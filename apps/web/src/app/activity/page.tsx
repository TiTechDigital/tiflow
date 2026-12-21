"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { useApp } from "@/lib/app-store";
import type { ActivityEvent } from "@/lib/app-types";

type Kind = ActivityEvent["type"] | "all";
const categories: Record<Kind, [string, string]> = {
  all: ["Tutte le attività", "All activity"],
  run: ["Esecuzioni", "Runs"],
  repair: ["Riparazioni", "Repairs"],
  pause: ["Pause e avvisi", "Pauses and alerts"],
  rollback: ["Ripristini", "Restores"],
  connection: ["Connessioni", "Connections"],
  mandate: ["Mandati", "Mandates"],
  robot: ["Robot", "Robots"],
  settings: ["Impostazioni", "Settings"],
};

export default function ActivityPage() {
  const { state, notify } = useApp();
  const it = state.locale === "it";
  const locale = it ? "it-IT" : "en-GB";
  const [filter, setFilter] = useState<Kind>("all");
  const [query, setQuery] = useState("");
  const actors = { system: it ? "Sistema" : "System", robot: "Robot", user: it ? "Utente" : "User" };
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const time = new Intl.DateTimeFormat(locale, { timeStyle: "short" });
  const groups = new Map<string, ActivityEvent[]>();
  const search = query.trim().toLocaleLowerCase(locale);
  const items = state.activity.filter(event => {
    if (filter !== "all" && event.type !== filter) return false;
    return [
      event.robotName, actors[event.actor], categories[event.type][it ? 0 : 1],
      it ? event.titleIt : event.titleEn, it ? event.detailIt : event.detailEn,
    ].join(" ").toLocaleLowerCase(locale).includes(search);
  }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

  for (const event of items) {
    const day = date.format(new Date(event.createdAt));
    const entries = groups.get(day);
    if (entries) entries.push(event);
    else groups.set(day, [event]);
  }

  const exportAudit = (format: "csv" | "json") => {
    const filename = `tiflow-audit-${state.activeAccountId}.${format}`;
    let content = "";
    let mime = "application/json;charset=utf-8;";
    if (format === "json") {
      content = JSON.stringify(items, null, 2);
    } else {
      mime = "text/csv;charset=utf-8;";
      const header = "Data,Tipo,Attore,Robot,Titolo,Dettaglio\n";
      const rows = items.map((e) => {
        const title = (it ? e.titleIt : e.titleEn).replaceAll('"', '""');
        const detail = (it ? e.detailIt : e.detailEn).replaceAll('"', '""');
        return `"${e.createdAt}","${e.type}","${e.actor}","${e.robotName ?? ""}","${title}","${detail}"`;
      });
      content = header + rows.join("\n");
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    notify(
      it ? `Audit log esportato: ${filename}` : `Audit log exported: ${filename}`,
      "success"
    );
  };

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="page-title">{it ? "Attività" : "Activity"}</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!items.length}
            onClick={() => exportAudit("csv")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D3D0] bg-white px-3 py-1.5 text-sm font-medium text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-40 cursor-pointer"
          >
            <Download className="size-3.5" />
            CSV
          </button>
          <button
            type="button"
            disabled={!items.length}
            onClick={() => exportAudit("json")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D3D0] bg-white px-3 py-1.5 text-sm font-medium text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-40 cursor-pointer"
          >
            <Download className="size-3.5" />
            JSON
          </button>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-4">
        <select
          aria-label={it ? "Tipo di attività" : "Activity type"}
          value={filter}
          onChange={event => setFilter(event.target.value as Kind)}
          className="h-11 max-w-[48%] rounded-md border border-[#D4D3D0] bg-white px-2 text-ui sm:w-52"
        >
          {Object.entries(categories).map(([id, names]) => (
            <option key={id} value={id}>{names[it ? 0 : 1]}</option>
          ))}
        </select>
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#615D59]" />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)}
            aria-label={it ? "Cerca nelle attività" : "Search activity"}
            placeholder={it ? "Cerca attività" : "Search activity"}
            className="h-11 w-full rounded-md border border-[#D4D3D0] pl-9 pr-2 text-ui" />
        </div>
        <span role="status" className="hidden text-sm text-[#615D59] sm:block">
          {items.length} {it ? "attività" : items.length === 1 ? "event" : "events"}
        </span>
      </div>
      {!items.length && (
        <div role="status" className="py-12 text-center">
          <p>{it ? "Nessuna attività trovata." : "No matching activity."}</p>
          <button type="button" className="mt-2 font-semibold text-[#0066C4] hover:underline"
            onClick={() => { setQuery(""); setFilter("all"); }}>
            {it ? "Cancella filtri" : "Clear filters"}
          </button>
        </div>
      )}
      {Array.from(groups, ([day, events]) => (
        <section key={day} className="mt-7">
          <h2 className="border-b border-[#D4D3D0] pb-2 text-ui font-semibold">{day}</h2>
          <ol className="divide-y divide-[#EAE9E6]">
            {events.map(event => {
              const title = it ? event.titleIt : event.titleEn;
              const linked = event.robotName && state.robots.some(robot => robot.id === event.robotId);
              return (
                <li key={event.id} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 py-4 sm:gap-x-8">
                  <time dateTime={event.createdAt} className="text-sm text-[#615D59] tabular-nums">
                    {time.format(new Date(event.createdAt))}
                  </time>
                  <div className="min-w-0 wrap-anywhere">
                    <h3 className="text-base font-semibold leading-snug">
                      {linked ? <Link className="hover:text-[#0066C4] hover:underline" href={`/robots/${event.robotId}`}>{event.robotName}</Link> : title}
                    </h3>
                    {linked && <p className="text-ui">{title}</p>}
                    <p className="mt-1 text-sm text-[#615D59]">{it ? event.detailIt : event.detailEn}</p>
                    <p className="mt-1 text-caption text-[#676560]">{actors[event.actor]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </AppShell>
  );
}
