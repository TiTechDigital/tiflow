"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Play,
  Plus,
  Search,
} from "lucide-react";
import { FilterOptions } from "@/components/app/FilterOptions";
import { AppShell } from "@/components/app/AppShell";
import { RobotStatusBadge } from "@/components/app/StatusBadge";
import { useApp } from "@/lib/app-store";
import { RobotStatus } from "@/lib/app-types";

function formatDate(iso: string | null, locale: "it" | "en") {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function DashboardPage() {
  const { state, toggleRobotEnabled, runRobotNow } = useApp();
  const isIt = state.locale === "it";

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RobotStatus | "all">("all");

  const [client, setClient] = useState("");
  const clients = Array.from(new Set(state.connections.map(c => c.clientName).filter(Boolean))).sort();

  const activeCount = state.robots.filter((r) => r.enabled).length;
  const attentionRobots = state.robots.filter(
    (r) => r.status === "needs_attention"
  );

  const filteredRobots = useMemo(() => {
    return state.robots.filter((r) => {
      if (client && !state.connections.some(c => c.id === r.portalConnectionId && c.clientName === client)) return false;
      if (filter !== "all" && r.status !== filter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          r.name.toLowerCase().includes(q) ||
          r.portalName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.robots, state.connections, client, filter, query]);

  const filters: { id: RobotStatus | "all"; label: string }[] = [
    { id: "all", label: isIt ? "Tutti" : "All" },
    { id: "healthy", label: isIt ? "Operativi" : "Active" },
    { id: "repairing", label: isIt ? "Riparazione" : "Repairing" },
    { id: "paused", label: isIt ? "In pausa" : "Paused" },
    { id: "needs_attention", label: isIt ? "Attenzione" : "Attention" },
  ];

  const emptyResults = (
    <div role="status">
      <p>{isIt ? "Nessun robot trovato." : "No matching robots."}</p>
      <button type="button" className="mt-2 font-semibold text-[#0066C4] hover:underline"
        onClick={() => { setClient(""); setFilter("all"); setQuery(""); }}>
        {isIt ? "Cancella filtri" : "Clear filters"}
      </button>
    </div>
  );

  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="page-title">
            {isIt ? "Robot" : "Robots"}
          </h1>
        </div>

        <Link
          href="/robots/new"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-[6px] bg-[#0066C4] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#0061B8] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          {isIt ? "Nuovo robot" : "New robot"}
        </Link>
      </div>

      {/* Top 4 KPIs — concise labels so mobile never wraps awkwardly */}
      <div className="mt-6 grid grid-cols-2 gap-y-6 border-y border-[#EAE9E6] py-5 sm:grid-cols-4">
        {[
          [isIt ? "Robot attivi" : "Active robots", `${activeCount} / ${state.robots.length}`],
          [isIt ? "Esecuzioni oggi" : "Runs today", state.runsToday],
          [isIt ? "Riparazioni · 30 gg" : "Repairs · 30 days", state.repairsLast30d],
          [isIt ? "Ore risparmiate · 30 gg" : "Hours saved · 30 days", `${state.hoursSaved} h`],
        ].map(([label, value]) => (
          <dl key={label} className="flex flex-col justify-between px-2 even:border-l border-[#EAE9E6] sm:not-first:border-l sm:px-4 first:sm:pl-0">
            <dt className="text-caption font-medium text-[#615D59]">{label}</dt>
            <dd className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">{value}</dd>
          </dl>
        ))}
      </div>

      {/* Setup checklist, gone once every step is done */}
      {!(state.connections.some((c) => c.mandateAccepted) && state.robots.length > 0) && (
      <details className="mt-5 rounded-xl border border-[#EAE9E6] bg-[#FAF9F7] px-5 py-3.5 text-sm">
        <summary className="cursor-pointer font-semibold text-[#191918] select-none">
          {isIt ? "Primi passi" : "Getting started"}{" "}
          <span className="ml-1 font-mono text-caption font-normal text-[#615D59]">
            ({[
              state.connections.length > 0,
              state.connections.some((c) => c.mandateAccepted),
              state.robots.length > 0,
            ].filter(Boolean).length}
            /3)
          </span>
        </summary>
        <ol className="mt-3 grid grid-cols-1 gap-2 border-t border-[#EAE9E6] pt-3 sm:grid-cols-3 text-caption">
          {[
            {
              done: state.connections.length > 0,
              label: isIt ? "1. Collega un portale GDO" : "1. Connect a GDO portal",
              href: "/connections",
            },
            {
              done: state.connections.some((c) => c.mandateAccepted),
              label: isIt ? "2. Conferma il mandato scritto" : "2. Accept written mandate",
              href: "/connections",
            },
            {
              done: state.robots.length > 0,
              label: isIt ? "3. Attiva il primo robot" : "3. Activate first robot",
              href: "/robots/new",
            },
          ].map((step) => (
            <li key={step.label}>
              <Link
                href={step.href}
                className={`flex items-center gap-2 rounded-md px-2.5 py-2 transition ${
                  step.done
                    ? "bg-[#E6F4F1] text-[#086759] font-semibold"
                    : "bg-white border border-[#EAE9E6] text-[#191918] hover:bg-[#F6F5F4]"
                }`}
              >
                <span aria-hidden="true">{step.done ? "✓" : "○"}</span>
                <span>{step.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </details>
      )}

      {/* Attention Alert Banner */}
      {attentionRobots.length > 0 && (
        <div className="mt-5 rounded-xl border border-[#F5D0C9] bg-[#FDF2F0] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="mt-0.5 h-4 w-4 text-[#A83930] shrink-0" />
            <div className="text-sm min-w-0">
              <p className="font-semibold text-[#9C2F27]">
                {isIt
                  ? `${attentionRobots.length} robot richiede attenzione`
                  : `${attentionRobots.length} robot needs attention`}
              </p>
              <p className="text-[#9C2F27] wrap-anywhere">
                {attentionRobots.map((r) => r.name).join(", ")}
              </p>
            </div>
          </div>
          <Link
            href={`/robots/${attentionRobots[0].id}`}
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1 rounded-[6px] bg-white px-3 py-1.5 text-caption font-semibold text-[#9C2F27] border border-[#F2CBC4] hover:bg-[#FAF8F7] transition whitespace-nowrap"
          >
            {isIt ? "Apri" : "Open"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {clients.length > 0 && (
        <label className="mt-6 flex flex-wrap items-center gap-3 text-ui font-semibold">
          {isIt ? "Filtra robot per cliente" : "Filter robots by client"}
          <select value={client} onChange={event => setClient(event.target.value)}
            className="rounded-md border border-[#D4D3D0] bg-white px-3 py-2 font-normal">
            <option value="">{isIt ? "Tutti i clienti" : "All clients"}</option>
            {clients.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      )}

      {/* Search & Filters */}
      <div className="mt-6 flex items-center justify-between gap-2 sm:gap-3">
        <FilterOptions
          label={isIt ? "Stato robot" : "Robot status"}
          options={filters}
          value={filter}
          onChange={setFilter}
        />
        <div className="relative min-w-0 flex-1 lg:max-w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--ink-subtle)]" />
          <input
            type="search"
            aria-label={isIt ? "Cerca" : "Search"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isIt ? "Cerca robot o portale…" : "Search robot or portal…"}
            className="h-11 w-full rounded-md border border-[#D4D3D0] bg-white pl-8 pr-3 py-2 text-sm text-[#191918] outline-none focus:border-[#0066C4]"
          />
        </div>
      </div>

      {/* MOBILE NATIVE CARDS (xl:hidden sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0) — zero horizontal scroll, zero broken wrapping */}
      <div className="mt-4 space-y-3 xl:hidden sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0">
        {filteredRobots.length === 0 ? (
          <div className="rounded-xl border border-[#EAE9E6] bg-white p-8 text-center text-sm text-[var(--ink-subtle)]">
            {emptyResults}
          </div>
        ) : (
          filteredRobots.map((robot) => (
            <div
              key={robot.id}
              className="rounded-xl border border-[#EAE9E6] bg-white p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/robots/${robot.id}`}
                    className="block text-base font-semibold text-[#191918] leading-snug hover:text-[#0066C4]"
                  >
                    {robot.name}
                  </Link>
                  <p className="mt-0.5 text-caption text-[#615D59] truncate">
                    {robot.portalName}
                  </p>
                </div>
                <RobotStatusBadge status={robot.status} locale={state.locale} />
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-[#615D59]">
                <span className="font-mono text-caption text-[#191918] bg-[#F6F5F4] px-1.5 py-0.5 rounded">
                  v{robot.activeVersionNumber} · ~{robot.expectedDocs} doc
                </span>
                <span className="whitespace-nowrap">
                  {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#F1F0EE] pt-3">
                <span className="text-caption text-[var(--ink-subtle)] tabular-nums whitespace-nowrap">
                  {formatDate(robot.lastRunAt, state.locale)}
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => runRobotNow(robot.id)}
                    disabled={robot.status === "repairing"}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-[#EAE9E6] bg-white px-3 py-1.5 text-caption font-semibold text-[#191918] active:bg-[#F6F5F4] disabled:opacity-50"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    {isIt ? "Esegui" : "Run"}
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={robot.enabled}
                    onClick={() => toggleRobotEnabled(robot.id)}
                    className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer ${
                      robot.enabled ? "bg-[#0066C4]" : "bg-[#D6D3CD]"
                    }`}
                    aria-label={`${isIt ? "Attiva/Disattiva" : "Toggle robot"} ${robot.name}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform mt-0.5 ${
                        robot.enabled ? "translate-x-[18px]" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* DESKTOP TABLE (hidden xl:block) — crisp alignment & whitespace-nowrap */}
      <div className="mt-4 hidden xl:block overflow-x-auto rounded-xl border border-[#EAE9E6] bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#EAE9E6] bg-[#FAF9F7] text-caption font-semibold text-[#615D59]">
              <th className="px-3 py-3">{isIt ? "Nome" : "Name"}</th>
              <th className="px-2 py-3">{isIt ? "Portale" : "Portal"}</th>
              <th className="px-2 py-3">
                {isIt ? "Programmazione" : "Schedule"}
              </th>
              <th className="px-2 py-3">
                {isIt ? "Ultima esecuzione" : "Last run"}
              </th>
              <th className="px-2 py-3">{isIt ? "Stato" : "Status"}</th>
              <th className="px-2 py-3">
                {isIt ? "Ultima riparazione" : "Last repair"}
              </th>
              <th className="px-3 py-3 text-right">{isIt ? "Azioni" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F0EE]">
            {filteredRobots.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-10 text-center text-[var(--ink-subtle)]">
                  {emptyResults}
                </td>
              </tr>
            ) : (
              filteredRobots.map((robot) => (
                <tr
                  key={robot.id}
                  className="hover:bg-[#FAF9F7] transition-colors"
                >
                  <td className="px-3 py-4">
                    <Link
                      href={`/robots/${robot.id}`}
                      className="font-semibold text-[#191918] hover:text-[#0066C4] transition-colors wrap-anywhere"
                    >
                      {robot.name}
                    </Link>
                    <p className="font-mono text-caption text-[var(--ink-subtle)] whitespace-nowrap">
                      v{robot.activeVersionNumber} · ~{robot.expectedDocs}{" "}
                      {isIt ? "doc" : "docs"}
                    </p>
                  </td>
                  <td className="px-2 py-4 text-[#615D59] wrap-anywhere">
                    {robot.portalName}
                  </td>
                  <td className="px-2 py-4 text-[#615D59] wrap-anywhere">
                    {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn}
                  </td>
                  <td className="px-2 py-4 text-[#615D59] tabular-nums whitespace-nowrap">
                    {formatDate(robot.lastRunAt, state.locale)}
                  </td>
                  <td className="px-2 py-4">
                    <RobotStatusBadge status={robot.status} locale={state.locale} />
                  </td>
                  <td className="px-2 py-4 text-[#615D59] tabular-nums whitespace-nowrap">
                    {formatDate(robot.lastRepairAt, state.locale)}
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => runRobotNow(robot.id)}
                        disabled={robot.status === "repairing"}
                        className="inline-flex items-center gap-1 rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-caption font-medium text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        {isIt ? "Esegui" : "Run"}
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={robot.enabled}
                        onClick={() => toggleRobotEnabled(robot.id)}
                        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer ${
                          robot.enabled ? "bg-[#0066C4]" : "bg-[#D6D3CD]"
                        }`}
                        aria-label={`${isIt ? "Attiva/Disattiva" : "Toggle robot"} ${robot.name}`}
                      >
                        <span
                          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform mt-0.5 ${
                            robot.enabled ? "translate-x-[18px]" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
