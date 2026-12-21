"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  Bot,
  Link2,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { useApp } from "@/lib/app-store";
import { ActivityEvent } from "@/lib/app-types";

function fmtDate(iso: string, locale: "it" | "en") {
  return new Date(iso).toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ActivityPage() {
  const { state } = useApp();
  const isIt = state.locale === "it";
  const [filter, setFilter] = useState<ActivityEvent["type"] | "all">("all");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    return state.activity.filter((a) => {
      if (filter !== "all" && a.type !== filter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          a.titleIt.toLowerCase().includes(q) ||
          a.titleEn.toLowerCase().includes(q) ||
          a.detailIt.toLowerCase().includes(q) ||
          a.detailEn.toLowerCase().includes(q) ||
          (a.robotName ?? "").toLowerCase().includes(q) ||
          a.actor.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.activity, filter, query]);

  const iconFor = (type: ActivityEvent["type"]) => {
    switch (type) {
      case "repair":
        return { Icon: Sparkles, cls: "bg-[#EBF5FE] text-[#0075DE]" };
      case "pause":
        return { Icon: AlertTriangle, cls: "bg-[#FDF2F0] text-[#C4554D]" };
      case "rollback":
        return { Icon: RotateCcw, cls: "bg-[#F1F0EE] text-[#615D59]" };
      case "connection":
        return { Icon: Link2, cls: "bg-[#E6F4F1] text-[#0F7B6C]" };
      case "mandate":
        return { Icon: ShieldCheck, cls: "bg-[#FEF3C7] text-[#92400E]" };
      case "robot":
        return { Icon: Bot, cls: "bg-[#EBF5FE] text-[#0075DE]" };
      case "settings":
        return { Icon: Settings, cls: "bg-[#F1F0EE] text-[#615D59]" };
      default:
        return { Icon: Activity, cls: "bg-[#E6F4F1] text-[#0F7B6C]" };
    }
  };

  const chips: { id: ActivityEvent["type"] | "all"; label: string }[] = [
    { id: "all", label: isIt ? "Tutto" : "All" },
    { id: "run", label: isIt ? "Esecuzioni" : "Runs" },
    { id: "repair", label: isIt ? "Riparazioni" : "Repairs" },
    { id: "pause", label: isIt ? "Pause / Allarmi" : "Pauses / Alarms" },
    { id: "mandate", label: isIt ? "Mandati" : "Mandates" },
    { id: "connection", label: isIt ? "Connessioni" : "Connections" },
  ];

  return (
    <AppShell>
      <div>
        <h1 className="text-[28px] font-bold tracking-[-0.025em] text-[#191918]">
          {isIt ? "Attività e audit log" : "Activity & audit log"}
        </h1>
        <p className="mt-1 text-[14px] text-[#615D59]">
          {isIt
            ? "Cronologia completa di esecuzioni, auto-riparazioni, mandati e azioni utente."
            : "Complete timeline of runs, self-repairs, mandates, and user actions."}
        </p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                filter === c.id
                  ? "bg-[#191918] text-white"
                  : "bg-[#F6F5F4] text-[#615D59] hover:text-[#191918]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-56 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#918C86]" />
          <input
            type="search"
            aria-label={isIt ? "Cerca" : "Search"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isIt ? "Cerca negli eventi…" : "Search events…"}
            className="w-full rounded-[6px] border border-[#EAE9E6] bg-white pl-8 pr-3 py-1.5 text-[13px] text-[#191918] outline-none focus:border-[#0075DE]"
          />
        </div>
      </div>

      <div className="mt-5 divide-y divide-[#F1F0EE] rounded-xl border border-[#EAE9E6] bg-white">
        {items.length === 0 ? (
          <div className="p-10 text-center text-[13px] text-[#918C86]">
            {isIt ? "Nessun evento per questo filtro." : "No events for this filter."}
          </div>
        ) : (
          items.map((ev) => {
            const { Icon, cls } = iconFor(ev.type);
            return (
              <div
                key={ev.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cls}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#191918]">
                        {isIt ? ev.titleIt : ev.titleEn}
                      </p>
                      {ev.robotId && ev.robotName && (
                        <Link
                          href={`/robots/${ev.robotId}`}
                          className="rounded bg-[#F6F5F4] px-2 py-0.5 text-[11px] font-medium text-[#615D59] hover:text-[#0075DE]"
                        >
                          {ev.robotName}
                        </Link>
                      )}
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#615D59]">
                      {isIt ? ev.detailIt : ev.detailEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-11 sm:pl-0 shrink-0 text-[12px] text-[#918C86] tabular-nums">
                  <span className="font-mono text-[10px] uppercase">
                    {ev.actor}
                  </span>
                  <span>{fmtDate(ev.createdAt, state.locale)}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </AppShell>
  );
}
