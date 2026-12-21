"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Download,
  Play,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { PortalAvatar, RobotStatusBadge } from "@/components/app/StatusBadge";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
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

const CHART_14D = [
  { day: "08", ok: 5, fixed: 0, fail: 0 },
  { day: "09", ok: 6, fixed: 0, fail: 0 },
  { day: "10", ok: 5, fixed: 1, fail: 0 },
  { day: "11", ok: 7, fixed: 0, fail: 0 },
  { day: "12", ok: 6, fixed: 0, fail: 0 },
  { day: "13", ok: 3, fixed: 0, fail: 0 },
  { day: "14", ok: 4, fixed: 0, fail: 0 },
  { day: "15", ok: 6, fixed: 0, fail: 0 },
  { day: "16", ok: 7, fixed: 0, fail: 0 },
  { day: "17", ok: 6, fixed: 1, fail: 0 },
  { day: "18", ok: 7, fixed: 0, fail: 0 },
  { day: "19", ok: 6, fixed: 1, fail: 0 },
  { day: "20", ok: 7, fixed: 0, fail: 0 },
  { day: "21", ok: 8, fixed: 0, fail: 1 },
];

export default function DashboardPage() {
  const { state, toggleRobotEnabled, runRobotNow } = useApp();
  const isIt = state.locale === "it";

  const activeAccount =
    DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId) ?? DEMO_ACCOUNTS[0];
  const firstName = activeAccount.name.split(" ")[0];

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RobotStatus | "all">("all");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const activeCount = state.robots.filter((r) => r.enabled).length;
  const healthyCount = state.robots.filter((r) => r.status === "healthy").length;
  const pausedCount = state.robots.filter((r) => r.status === "paused").length;
  const attentionRobots = state.robots.filter(
    (r) => r.status === "needs_attention"
  );

  const healthPct =
    state.robots.length > 0
      ? Math.round((healthyCount / state.robots.length) * 100)
      : 0;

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

  const handleExportCsv = () => {
    const header = "Nome,Portale,Versione,Stato,UltimaEsecuzione,DocAttesi\n";
    const rows = state.robots
      .map(
        (r) =>
          `"${r.name}","${r.portalName}",v${r.activeVersionNumber},${r.status},"${r.lastRunAt}",${r.expectedDocs}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tiflow-report-${state.activeAccountId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filters: { id: RobotStatus | "all"; label: string }[] = [
    { id: "all", label: isIt ? "Tutti" : "All" },
    { id: "healthy", label: isIt ? "Sani" : "Healthy" },
    { id: "repairing", label: isIt ? "In riparazione" : "Repairing" },
    { id: "paused", label: isIt ? "In pausa" : "Paused" },
    { id: "needs_attention", label: isIt ? "Attenzione" : "Needs attention" },
  ];

  // SVG Donut ring geometry
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const healthyLen = (healthyCount / Math.max(1, state.robots.length)) * circumference;
  const attentionLen =
    (attentionRobots.length / Math.max(1, state.robots.length)) * circumference;

  const maxBar = Math.max(...CHART_14D.map((d) => d.ok + d.fixed + d.fail));

  return (
    <AppShell>
      {/* Executive Greeting Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-0.5 text-[11px] font-semibold text-[#315CDB] mb-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#315CDB]" />
            {state.settings.companyName}
          </div>
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] text-[#101923]">
            {isIt ? `Buongiorno, ${firstName}` : `Welcome back, ${firstName}`}
          </h1>
          <p className="mt-1 text-[14px] text-[#52606B]">
            {isIt
              ? "Monitoraggio in tempo reale di robot, riparazioni autonome e portali GDO collegati."
              : "Real-time overview of robots, autonomous repairs, and connected GDO portals."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9EDF0] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#25313C] shadow-[0_1px_2px_rgba(16,25,35,0.04)] hover:border-[#315CDB]/40 hover:text-[#315CDB] transition cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {isIt ? "Esporta CSV" : "Export CSV"}
          </button>
          <Link
            href="/robots/new"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#315CDB] to-[#244BC2] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(49,92,219,0.65)] transition hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            {isIt ? "Nuovo robot" : "New robot"}
          </Link>
        </div>
      </div>

      {/* 4 Colorful Enterprise KPI Cards */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: isIt ? "Robot attivi" : "Active robots",
            value: String(activeCount),
            sub: `${state.robots.length} ${isIt ? "configurati" : "configured"}`,
            badge: `${healthPct}% OK`,
            bar: "from-[#315CDB] to-[#5B82F6]",
            iconBg: "bg-[#EEF2FF] text-[#315CDB]",
            badgeCls: "bg-[#EEF2FF] text-[#315CDB]",
            Icon: Bot,
          },
          {
            label: isIt ? "Esecuzioni oggi" : "Runs today",
            value: String(state.runsToday),
            sub: isIt ? "0 errori silenziosi" : "0 silent errors",
            badge: "+14%",
            bar: "from-[#066F68] to-[#0D9488]",
            iconBg: "bg-[#E6F4F2] text-[#066F68]",
            badgeCls: "bg-[#E6F4F2] text-[#066F68]",
            Icon: CheckCircle2,
          },
          {
            label: isIt ? "Auto-riparazioni (30 gg)" : "Auto-repairs (30d)",
            value: String(state.repairsLast30d),
            sub: isIt ? "Testate in sandbox" : "Verified in sandbox",
            badge: isIt ? "Conf. media 0,94" : "Avg 0.94",
            bar: "from-[#D97706] to-[#F59E0B]",
            iconBg: "bg-[#FFFBEB] text-[#D97706]",
            badgeCls: "bg-[#FFFBEB] text-[#B45309]",
            Icon: Sparkles,
          },
          {
            label: isIt ? "Ore risparmiate" : "Hours saved",
            value: `${state.hoursSaved}h`,
            sub: isIt ? "Ultimi 30 giorni" : "Last 30 days",
            badge: isIt ? "Stima admin" : "Admin est.",
            bar: "from-[#7C3AED] to-[#A78BFA]",
            iconBg: "bg-[#F5F3FF] text-[#7C3AED]",
            badgeCls: "bg-[#F5F3FF] text-[#6D28D9]",
            Icon: Clock,
          },
        ].map((kpi) => {
          const Icon = kpi.Icon;
          return (
            <div
              key={kpi.label}
              className="relative overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white p-5 shadow-[0_1px_3px_rgba(16,25,35,0.04)] hover:shadow-[0_8px_24px_-10px_rgba(16,25,35,0.12)] transition"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${kpi.bar}`}
              />
              <div className="flex items-start justify-between gap-2">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${kpi.iconBg}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${kpi.badgeCls}`}>
                  <TrendingUp className="h-2.5 w-2.5" />
                  {kpi.badge}
                </span>
              </div>
              <p className="mt-4 text-[12px] font-semibold text-[#52606B]">
                {kpi.label}
              </p>
              <p className="mt-1 text-[32px] font-bold tracking-[-0.03em] text-[#101923] tabular-nums leading-none">
                {kpi.value}
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#8292A1]">
                {kpi.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Attention Alert Banner */}
      {attentionRobots.length > 0 && (
        <div className="mt-6 rounded-2xl border border-[#FECACA] bg-gradient-to-r from-[#FEF2F2] to-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FEE2E2] text-[#DC2626]">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div className="text-[13px]">
              <p className="font-bold text-[#991B1B]">
                {isIt
                  ? `${attentionRobots.length} robot in pausa: richiede revisione umana`
                  : `${attentionRobots.length} robot paused: needs human review`}
              </p>
              <p className="text-[#B91C1C]/80">
                {attentionRobots.map((r) => r.name).join(", ")} —{" "}
                {isIt
                  ? "confidenza sotto soglia 0,80 o verifica 2FA richiesta."
                  : "confidence below 0.80 gate or 2FA verification required."}
              </p>
            </div>
          </div>
          <Link
            href={`/robots/${attentionRobots[0].id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#B91C1C] transition"
          >
            {isIt ? "Gestisci ora" : "Review now"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Charts Row: 14-day Stacked Run Chart + Fleet Health Donut */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: 14-day Bar Chart */}
        <div className="lg:col-span-8 rounded-2xl border border-[#E9EDF0] bg-white p-6 shadow-[0_1px_3px_rgba(16,25,35,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-[15px] font-bold text-[#101923]">
                {isIt ? "Attività ultimi 14 giorni" : "Last 14 days activity"}
              </h2>
              <p className="text-[12px] text-[#52606B]">
                {isIt
                  ? "Distribuzione giornaliera tra run normali, auto-riparati e pause."
                  : "Daily breakdown of normal runs, auto-repairs, and pauses."}
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold text-[#52606B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#315CDB]" />
                {isIt ? "Normali" : "Normal"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#066F68]" />
                {isIt ? "Riparati" : "Repaired"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#DC2626]" />
                {isIt ? "Attenzione" : "Attention"}
              </span>
            </div>
          </div>

          <div className="relative flex h-44 items-end justify-between gap-1.5 sm:gap-2.5 pt-6 border-b border-[#E9EDF0]">
            {CHART_14D.map((d, idx) => {
              const total = d.ok + d.fixed + d.fail;
              const okH = (d.ok / maxBar) * 100;
              const fixedH = (d.fixed / maxBar) * 100;
              const failH = (d.fail / maxBar) * 100;
              const isHover = hoveredBar === idx;

              return (
                <div
                  key={d.day}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="relative flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                >
                  {isHover && (
                    <div className="absolute -top-7 z-10 whitespace-nowrap rounded-lg bg-[#101923] px-2 py-1 font-mono text-[10px] font-semibold text-white shadow-md">
                      {d.day} dic: {total} run
                    </div>
                  )}
                  <div className="w-full max-w-[28px] flex flex-col-reverse gap-0.5 rounded-t-md overflow-hidden h-full justify-start">
                    <div
                      className={`w-full rounded-sm transition-all ${
                        isHover ? "bg-[#244BC2]" : "bg-[#315CDB]"
                      }`}
                      style={{ height: `${okH}%` }}
                    />
                    {d.fixed > 0 && (
                      <div
                        className="w-full rounded-sm bg-[#066F68]"
                        style={{ height: `${fixedH}%` }}
                      />
                    )}
                    {d.fail > 0 && (
                      <div
                        className="w-full rounded-sm bg-[#DC2626]"
                        style={{ height: `${failH}%` }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[#8292A1]">
            {CHART_14D.map((d) => (
              <span key={d.day} className="flex-1 text-center">
                {d.day}
              </span>
            ))}
          </div>
        </div>

        {/* Right: SVG Donut Fleet Health */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E9EDF0] bg-white p-6 shadow-[0_1px_3px_rgba(16,25,35,0.04)] flex flex-col justify-between">
          <div>
            <h2 className="text-[15px] font-bold text-[#101923]">
              {isIt ? "Salute flotta" : "Fleet health"}
            </h2>
            <p className="text-[12px] text-[#52606B]">
              {isIt ? "Stato attuale dei robot e mandati." : "Current status across robots."}
            </p>
          </div>

          <div className="my-4 flex items-center justify-center">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="13"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#066F68"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray={`${healthyLen} ${circumference}`}
                />
                {attentionLen > 0 && (
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray={`${attentionLen} ${circumference}`}
                    strokeDashoffset={-healthyLen}
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[24px] font-bold text-[#101923] tabular-nums leading-none">
                  {healthPct}%
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#066F68]">
                  {isIt ? "Sani" : "Healthy"}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#52606B]">
                <span className="h-2 w-2 rounded-full bg-[#066F68]" />
                {isIt ? "Sani & operativi" : "Healthy & running"}
              </span>
              <span className="font-mono font-bold text-[#101923] tabular-nums">
                {healthyCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#52606B]">
                <span className="h-2 w-2 rounded-full bg-[#64748B]" />
                {isIt ? "In pausa" : "Paused"}
              </span>
              <span className="font-mono font-bold text-[#101923] tabular-nums">
                {pausedCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#52606B]">
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                {isIt ? "Richiede attenzione" : "Needs attention"}
              </span>
              <span className="font-mono font-bold text-[#101923] tabular-nums">
                {attentionRobots.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-xl px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                filter === f.id
                  ? "bg-[#101923] text-white shadow-xs"
                  : "border border-[#E9EDF0] bg-white text-[#52606B] hover:border-[#315CDB]/40 hover:text-[#101923]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8292A1]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isIt ? "Cerca robot o portale…" : "Search robot or portal…"}
            className="w-full rounded-xl border border-[#E9EDF0] bg-white pl-9 pr-3 py-2 text-[13px] text-[#101923] outline-none focus:border-[#315CDB] focus:ring-2 focus:ring-[#315CDB]/10"
          />
        </div>
      </div>

      {/* Upgraded Robots Table with Portal Avatars & 7-day Sparkline Dots */}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E9EDF0] bg-white shadow-[0_1px_3px_rgba(16,25,35,0.04)]">
        <table className="w-full min-w-[880px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#E9EDF0] bg-[#F7F9FC] text-[11px] font-bold uppercase tracking-wider text-[#52606B]">
              <th className="px-5 py-3.5">{isIt ? "Robot" : "Robot"}</th>
              <th className="px-4 py-3.5">{isIt ? "Programmazione" : "Schedule"}</th>
              <th className="px-4 py-3.5">{isIt ? "Ultimi 7 gg" : "Last 7d"}</th>
              <th className="px-4 py-3.5">{isIt ? "Ultima esecuzione" : "Last run"}</th>
              <th className="px-4 py-3.5">{isIt ? "Stato" : "Status"}</th>
              <th className="px-4 py-3.5">{isIt ? "Ultima riparazione" : "Last repair"}</th>
              <th className="px-5 py-3.5 text-right">{isIt ? "Azioni" : "Actions"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filteredRobots.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-[#8292A1]">
                  {isIt
                    ? "Nessun robot trovato con questi filtri."
                    : "No robots match these filters."}
                </td>
              </tr>
            ) : (
              filteredRobots.map((robot) => {
                const dots =
                  robot.status === "needs_attention"
                    ? ["ok", "ok", "ok", "ok", "fixed", "ok", "fail"]
                    : robot.status === "paused"
                      ? ["ok", "ok", "off", "off", "off", "off", "off"]
                      : robot.lastRepairAt
                        ? ["ok", "ok", "ok", "fixed", "ok", "ok", "ok"]
                        : ["ok", "ok", "ok", "ok", "ok", "ok", "ok"];

                return (
                  <tr
                    key={robot.id}
                    className="hover:bg-[#F7F9FC]/70 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <PortalAvatar name={robot.portalName} />
                        <div>
                          <Link
                            href={`/robots/${robot.id}`}
                            className="font-bold text-[#101923] hover:text-[#315CDB] transition-colors"
                          >
                            {robot.name}
                          </Link>
                          <p className="text-[11px] text-[#52606B]">
                            {robot.portalName} ·{" "}
                            <span className="font-mono text-[#315CDB]">
                              v{robot.activeVersionNumber}
                            </span>{" "}
                            · ~{robot.expectedDocs} {isIt ? "doc" : "docs"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium text-[#52606B]">
                      {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1" title="Ultimi 7 giorni">
                        {dots.map((st, idx) => (
                          <span
                            key={idx}
                            className={`h-4 w-1.5 rounded-full ${
                              st === "ok"
                                ? "bg-[#066F68]"
                                : st === "fixed"
                                  ? "bg-[#315CDB]"
                                  : st === "fail"
                                    ? "bg-[#DC2626]"
                                    : "bg-[#E2E8F0]"
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[#52606B] tabular-nums">
                      {formatDate(robot.lastRunAt, state.locale)}
                    </td>
                    <td className="px-4 py-4">
                      <RobotStatusBadge status={robot.status} locale={state.locale} />
                    </td>
                    <td className="px-4 py-4 text-[#52606B] tabular-nums">
                      {formatDate(robot.lastRepairAt, state.locale)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => runRobotNow(robot.id)}
                          disabled={robot.status === "repairing"}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9EDF0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#101923] hover:border-[#315CDB] hover:text-[#315CDB] disabled:opacity-50 transition cursor-pointer"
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
                            robot.enabled ? "bg-[#315CDB]" : "bg-[#CBD5E1]"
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
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
