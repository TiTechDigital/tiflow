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

  const activeCount = state.robots.filter((r) => r.enabled).length;
  const attentionRobots = state.robots.filter(
    (r) => r.status === "needs_attention"
  );

  const filteredRobots = useMemo(() => {
    return state.robots.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          r.name.toLowerCase().includes(q) ||
          r.portalName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.robots, filter, query]);

  const filters: { id: RobotStatus | "all"; label: string }[] = [
    { id: "all", label: isIt ? "Tutti" : "All" },
    { id: "healthy", label: isIt ? "Sani" : "Healthy" },
    { id: "repairing", label: isIt ? "Riparazione" : "Repairing" },
    { id: "paused", label: isIt ? "In pausa" : "Paused" },
    { id: "needs_attention", label: isIt ? "Attenzione" : "Attention" },
  ];

  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-start sm:items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#191918]">
            {isIt ? "Robot" : "Robots"}
          </h1>
          <p className="mt-0.5 text-[13px] sm:text-[14px] text-[#615D59]">
            {isIt
              ? "Esecuzioni, auto-riparazioni e raccolta documenti."
              : "Runs, self-repairs, and document collection."}
          </p>
        </div>

        <Link
          href="/robots/new"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-[6px] bg-[#0075DE] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#0061B8] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{isIt ? "Nuovo" : "New"}</span>
          <span className="hidden sm:inline">{isIt ? "robot" : "robot"}</span>
        </Link>
      </div>

      {/* Top 4 KPIs — concise labels so mobile never wraps awkwardly */}
      <div className="mt-5 sm:mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: isIt ? "Robot attivi" : "Active robots",
            value: String(activeCount),
            sub: `${state.robots.length} ${isIt ? "totali" : "total"}`,
          },
          {
            label: isIt ? "Run oggi" : "Runs today",
            value: String(state.runsToday),
            sub: isIt ? "Tracciate" : "Logged",
          },
          {
            label: isIt ? "Auto-fix (30g)" : "Auto-fixes (30d)",
            value: String(state.repairsLast30d),
            sub: isIt ? "In sandbox" : "In sandbox",
          },
          {
            label: isIt ? "Ore risparmiate" : "Hours saved",
            value: `${state.hoursSaved}h`,
            sub: isIt ? "Ultimi 30 giorni" : "Last 30 days",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-[#F6F5F4] p-4 sm:p-5 flex flex-col justify-between"
          >
            <p className="text-[12px] font-medium text-[#615D59] truncate">
              {kpi.label}
            </p>
            <p className="mt-2 text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] text-[#191918] tabular-nums leading-none">
              {kpi.value}
            </p>
            <p className="mt-1.5 text-[11px] text-[#918C86] truncate">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Attention Alert Banner */}
      {attentionRobots.length > 0 && (
        <div className="mt-5 rounded-xl border border-[#F5D0C9] bg-[#FDF2F0] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="mt-0.5 h-4 w-4 text-[#C4554D] shrink-0" />
            <div className="text-[13px] min-w-0">
              <p className="font-semibold text-[#9C2F27]">
                {isIt
                  ? `${attentionRobots.length} robot richiede attenzione`
                  : `${attentionRobots.length} robot needs attention`}
              </p>
              <p className="text-[#9C2F27]/80 truncate">
                {attentionRobots.map((r) => r.name).join(", ")}
              </p>
            </div>
          </div>
          <Link
            href={`/robots/${attentionRobots[0].id}`}
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1 rounded-[6px] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#9C2F27] border border-[#F2CBC4] hover:bg-[#FAF8F7] transition whitespace-nowrap"
          >
            {isIt ? "Apri" : "Open"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Search & Filters */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer whitespace-nowrap ${
                filter === f.id
                  ? "bg-[#191918] text-white"
                  : "bg-[#F6F5F4] text-[#615D59] hover:text-[#191918]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#918C86]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isIt ? "Cerca robot o portale…" : "Search robot or portal…"}
            className="w-full rounded-[6px] border border-[#EAE9E6] bg-white pl-8 pr-3 py-2 text-[13px] text-[#191918] outline-none focus:border-[#0075DE]"
          />
        </div>
      </div>

      {/* MOBILE NATIVE CARDS (md:hidden) — zero horizontal scroll, zero broken wrapping */}
      <div className="mt-4 space-y-3 md:hidden">
        {filteredRobots.length === 0 ? (
          <div className="rounded-xl border border-[#EAE9E6] bg-white p-8 text-center text-[13px] text-[#918C86]">
            {isIt
              ? "Nessun robot trovato con questi filtri."
              : "No robots match these filters."}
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
                    className="block text-[15px] font-semibold text-[#191918] leading-snug hover:text-[#0075DE]"
                  >
                    {robot.name}
                  </Link>
                  <p className="mt-0.5 text-[12px] text-[#615D59] truncate">
                    {robot.portalName}
                  </p>
                </div>
                <RobotStatusBadge status={robot.status} locale={state.locale} />
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#615D59]">
                <span className="font-mono text-[11px] text-[#191918] bg-[#F6F5F4] px-1.5 py-0.5 rounded">
                  v{robot.activeVersionNumber} · ~{robot.expectedDocs} doc
                </span>
                <span className="whitespace-nowrap">
                  {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#F1F0EE] pt-3">
                <span className="text-[11px] text-[#918C86] tabular-nums whitespace-nowrap">
                  {formatDate(robot.lastRunAt, state.locale)}
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => runRobotNow(robot.id)}
                    disabled={robot.status === "repairing"}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-[#EAE9E6] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#191918] active:bg-[#F6F5F4] disabled:opacity-50"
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
                      robot.enabled ? "bg-[#0075DE]" : "bg-[#D6D3CD]"
                    }`}
                    aria-label={isIt ? "Attiva/Disattiva" : "Toggle robot"}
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

      {/* DESKTOP TABLE (hidden md:block) — crisp alignment & whitespace-nowrap */}
      <div className="mt-4 hidden md:block overflow-x-auto rounded-xl border border-[#EAE9E6] bg-white">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#EAE9E6] bg-[#FAF9F7] text-[12px] font-semibold text-[#615D59]">
              <th className="px-5 py-3">{isIt ? "Nome" : "Name"}</th>
              <th className="px-4 py-3">{isIt ? "Portale" : "Portal"}</th>
              <th className="px-4 py-3 whitespace-nowrap">
                {isIt ? "Programmazione" : "Schedule"}
              </th>
              <th className="px-4 py-3 whitespace-nowrap">
                {isIt ? "Ultima esecuzione" : "Last run"}
              </th>
              <th className="px-4 py-3">{isIt ? "Stato" : "Status"}</th>
              <th className="px-4 py-3 whitespace-nowrap">
                {isIt ? "Ultima riparazione" : "Last repair"}
              </th>
              <th className="px-5 py-3 text-right">{isIt ? "Azioni" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F0EE]">
            {filteredRobots.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-[#918C86]">
                  {isIt
                    ? "Nessun robot trovato con questi filtri."
                    : "No robots match these filters."}
                </td>
              </tr>
            ) : (
              filteredRobots.map((robot) => (
                <tr
                  key={robot.id}
                  className="hover:bg-[#FAF9F7] transition-colors"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/robots/${robot.id}`}
                      className="font-semibold text-[#191918] hover:text-[#0075DE] transition-colors whitespace-nowrap"
                    >
                      {robot.name}
                    </Link>
                    <p className="font-mono text-[11px] text-[#918C86] whitespace-nowrap">
                      v{robot.activeVersionNumber} · ~{robot.expectedDocs}{" "}
                      {isIt ? "doc" : "docs"}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-[#615D59] whitespace-nowrap">
                    {robot.portalName}
                  </td>
                  <td className="px-4 py-4 text-[#615D59] whitespace-nowrap">
                    {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn}
                  </td>
                  <td className="px-4 py-4 text-[#615D59] tabular-nums whitespace-nowrap">
                    {formatDate(robot.lastRunAt, state.locale)}
                  </td>
                  <td className="px-4 py-4">
                    <RobotStatusBadge status={robot.status} locale={state.locale} />
                  </td>
                  <td className="px-4 py-4 text-[#615D59] tabular-nums whitespace-nowrap">
                    {formatDate(robot.lastRepairAt, state.locale)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => runRobotNow(robot.id)}
                        disabled={robot.status === "repairing"}
                        className="inline-flex items-center gap-1 rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-[12px] font-medium text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-50 cursor-pointer whitespace-nowrap"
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
                          robot.enabled ? "bg-[#0075DE]" : "bg-[#D6D3CD]"
                        }`}
                        aria-label={isIt ? "Attiva/Disattiva" : "Toggle robot"}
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
