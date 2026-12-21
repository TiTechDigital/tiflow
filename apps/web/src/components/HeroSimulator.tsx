"use client";

import React, { useEffect, useState } from "react";
import { MoreVertical, Play, RotateCcw, Download, FileText } from "lucide-react";
import { Locale } from "@/lib/landing-copy";

type PortalVersion = "v1" | "v2";
type Phase = "idle" | "login" | "alarm" | "repair" | "verify" | "done";

const ROWS = [
  { id: "NC-2025/0418", day: 18, amount: 2410 },
  { id: "NC-2025/0419", day: 19, amount: 890.5 },
  { id: "NC-2025/0420", day: 20, amount: 1145 },
];

export function HeroSimulator({ locale }: { locale: Locale }) {
  const [portal, setPortal] = useState<PortalVersion>("v2");
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    setAccepted(false);
    setPhase("idle");
  }, [portal]);

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;

    const sequence: Phase[] =
      portal === "v1"
        ? ["login", "done"]
        : ["login", "alarm", "repair", "verify", "done"];

    const currentIdx = sequence.indexOf(phase);
    const delay =
      phase === "login"
        ? 600
        : phase === "alarm"
          ? 850
          : phase === "repair"
            ? 1000
            : 750;

    const timer = setTimeout(() => {
      if (currentIdx < sequence.length - 1) {
        setPhase(sequence[currentIdx + 1]);
      } else {
        setPhase("done");
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, portal]);

  const start = () => setPhase("login");
  const isIt = locale === "it";

  const currency = new Intl.NumberFormat(isIt ? "it-IT" : "en-GB", { style: "currency", currency: "EUR" });
  const creditNotes = isIt ? "Note di credito" : "Credit notes";
  const documents = isIt ? "Documenti contabili" : "Accounting documents";
  const [accepted, setAccepted] = useState(false);
  const showCookieBanner = !accepted && portal === "v2" && phase !== "done" && phase !== "verify";
  const highlightMenu =
    portal === "v2" && (phase === "alarm" || phase === "repair" || phase === "verify");
  const highlightRowAction = portal === "v2" && (phase === "verify" || phase === "done");

  const entries: { time: string; label: string; detail: string; kind: "normal" | "warn" | "fix" | "ok" }[] = [];

  if (phase !== "idle") {
    entries.push({
      time: "07:00:01",
      label: isIt ? "Sessione aperta" : "Session opened",
      detail: isIt ? "Cookie cifrati AES-256 validi" : "AES-256 cookies valid",
      kind: "normal",
    });
  }

  if (portal === "v1" && phase === "done") {
    entries.push(
      {
        time: "07:00:02",
        label: isIt ? "Menu trovato" : "Menu located",
        detail: creditNotes,
        kind: "normal",
      },
      {
        time: "07:00:03",
        label: isIt ? "Raccolta completata" : "Collection complete",
        detail: isIt ? "14 documenti PDF, 0 chiamate IA" : "14 PDF docs, 0 AI calls",
        kind: "ok",
      }
    );
  }

  if (portal === "v2") {
    if (phase === "alarm" || phase === "repair" || phase === "verify" || phase === "done") {
      entries.push({
        time: "07:00:02",
        label: isIt ? "Allarme pagina" : "Page check alarm",
        detail: isIt
          ? 'Voce "Note di credito" non trovata'
          : '"Credit notes" link missing',
        kind: "warn",
      });
    }
    if (phase === "repair" || phase === "verify" || phase === "done") {
      entries.push({
        time: "07:00:04",
        label: isIt ? "Dati mascherati" : "Data masked",
        detail: isIt
          ? "Campi input e anagrafiche oscurati"
          : "Inputs and personal data masked",
        kind: "normal",
      });
      entries.push({
        time: "07:00:05",
        label: isIt ? "Nuovo percorso trovato" : "New path found",
        detail: isIt
          ? "Documenti contabili (confidenza 0,94)"
          : "Accounting documents (confidence 0.94)",
        kind: "fix",
      });
    }
    if (phase === "verify" || phase === "done") {
      entries.push({
        time: "07:00:06",
        label: isIt ? "Test in sandbox" : "Sandbox dry run",
        detail: isIt ? "Verificato su 3 documenti" : "Verified on 3 sample docs",
        kind: "fix",
      });
    }
    if (phase === "done") {
      entries.push({
        time: "07:00:07",
        label: isIt ? "Salvata versione v2" : "Saved version v2",
        detail: isIt
          ? "14 PDF consegnati alla cartella"
          : "14 PDFs delivered to folder",
        kind: "ok",
      });
    }
  }

  return (
    <div
      id="simulazione"
      className="rounded-xl bg-white notion-frame overflow-hidden"
    >
      {/* Notion-style clean top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE9E6] bg-[#FBFBF9] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E0DD]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E0DD]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E0DD]" />
          </div>

          <div className="inline-flex rounded-md bg-[#EFEEEC] p-0.5 text-xs font-medium">
            <button
              type="button"
              aria-pressed={portal === "v1"}
              onClick={() => setPortal("v1")}
              className={`rounded-[5px] px-2.5 py-1 transition cursor-pointer ${
                portal === "v1"
                  ? "bg-white text-[#191918] shadow-xs"
                  : "text-[#615D59] hover:text-[#191918]"
              }`}
            >
              {isIt ? "Portale v1" : "Portal v1"}
            </button>
            <button
              type="button"
              aria-pressed={portal === "v2"}
              onClick={() => setPortal("v2")}
              className={`rounded-[5px] px-2.5 py-1 transition cursor-pointer ${
                portal === "v2"
                  ? "bg-white text-[#191918] shadow-xs"
                  : "text-[#615D59] hover:text-[#191918]"
              }`}
            >
              {isIt ? "Portale v2 (modificato)" : "Portal v2 (updated)"}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={start}
          disabled={phase !== "idle" && phase !== "done"}
          className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#0066C4] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0061B8] disabled:opacity-60 cursor-pointer"
        >
          {phase === "done" ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              {isIt ? "Ripeti" : "Replay"}
            </>
          ) : phase === "idle" ? (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              {isIt ? "Avvia robot" : "Run robot"}
            </>
          ) : (
            <>{isIt ? "In corso..." : "Running..."}</>
          )}
        </button>
      </div>

      {/* Split view */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: GDO Supplier portal */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#EAE9E6] bg-white">
          <div className="flex flex-col sm:flex-row sm:min-h-[244px]">
            <aside className="flex sm:flex-col items-center sm:items-stretch gap-1.5 sm:gap-1 sm:w-44 shrink-0 border-b sm:border-b-0 sm:border-r border-[#EAE9E6] bg-[#F7F6F3] p-2.5 sm:p-3.5 overflow-x-auto">
              <p className="hidden sm:block px-2 pb-2 text-xs font-semibold text-[#191918]">
                SuperMercati Demo
              </p>
              <div className="shrink-0 rounded-[5px] px-2.5 py-1.5 text-xs text-[#615D59] whitespace-nowrap">
                {isIt ? "Ordini" : "Orders"}
              </div>
              <div
                className={`shrink-0 rounded-[5px] px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                  highlightMenu
                    ? "bg-[#E8F3FC] text-[#0066C4] ring-2 ring-[#0066C4]"
                    : "bg-white text-[#191918] shadow-xs"
                }`}
              >
                {portal === "v1" ? creditNotes : documents}
              </div>
              <div className="shrink-0 rounded-[5px] px-2.5 py-1.5 text-xs text-[#615D59] whitespace-nowrap">
                {isIt ? "Anagrafica" : "Profile"}
              </div>
            </aside>

            <div className="flex-1 p-4 sm:p-5 overflow-x-auto">
              <div className="flex items-baseline justify-between mb-3.5">
                <h4 className="text-base font-bold tracking-tight text-[#191918]">
                  {portal === "v1" ? creditNotes : documents}
                </h4>
                <span className="text-caption text-[var(--ink-subtle)] tabular-nums">
                  {isIt ? "3 di 14" : "3 of 14"}
                </span>
              </div>

              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#EAE9E6] text-[var(--ink-subtle)]">
                    <th className="py-2 pr-2 font-medium">ID</th>
                    <th className="py-2 pr-2 font-medium">{isIt ? "Data" : "Date"}</th>
                    <th className="py-2 pr-2 text-right font-medium">
                      {portal === "v1" ? (isIt ? "Importo" : "Amount") : (isIt ? "Totale netto" : "Net total")}
                    </th>
                    <th className="py-2 pl-2 w-12" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F0EE] tabular-nums">
                  {ROWS.map((row, idx) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-2 font-mono text-caption text-[#191918]">
                        {row.id}
                      </td>
                      <td className="py-2.5 pr-2 text-[#615D59]">{row.day} {isIt ? "dic" : "Dec"}</td>
                      <td className="py-2.5 pr-2 text-right text-[#191918]">
                        {currency.format(row.amount)}
                      </td>
                      <td className="py-2.5 pl-2 text-right">
                        {portal === "v1" ? (
                          <span className="inline-flex items-center gap-1 text-caption font-medium text-[#0066C4]">
                            <Download className="h-3 w-3" />
                            PDF
                          </span>
                        ) : (
                          <span
                            className={`inline-flex rounded-[4px] p-0.5 ${
                              highlightRowAction && idx === 0
                                ? "bg-[#E8F3FC] text-[#0066C4] ring-2 ring-[#0066C4]"
                                : "text-[var(--ink-subtle)]"
                            }`}
                          >
                            <MoreVertical className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {showCookieBanner && (
            <div className="flex items-center justify-between gap-3 border-t border-[#EAE9E6] bg-[#FBFBF9] px-4 py-2 text-caption text-[#615D59]">
              <span>
                {isIt
                  ? "Questo portale aggiornato utilizza cookie tecnici."
                  : "This updated portal uses technical cookies."}
              </span>
              <button type="button" onClick={() => setAccepted(true)} className="shrink-0 rounded-[4px] border border-[#DFDDD8] bg-white px-2 py-0.5 font-medium text-[#191918]">
                {isIt ? "Accetta" : "Accept"}
              </button>
            </div>
          )}
        </div>

        {/* Right: Clean Notion-style run log */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#F7F6F3] p-4 sm:p-5 min-h-[244px]">
          <div>
            <div className="flex items-center justify-between border-b border-[#E6E4DF] pb-2.5 mb-3.5">
              <span className="text-xs font-semibold text-[#191918]">
                {isIt ? "Registro esecuzione" : "Run log"}
              </span>
              <span
                className={`text-caption font-semibold ${
                  phase === "alarm"
                    ? "text-[#A83930]"
                    : phase === "done"
                      ? "text-[#086759]"
                      : "text-[var(--ink-subtle)]"
                }`}
              >
                {phase === "idle"
                  ? isIt
                    ? "Pronto"
                    : "Ready"
                  : phase === "done"
                    ? portal === "v2"
                      ? isIt
                        ? "Riparato · v2"
                        : "Repaired · v2"
                      : isIt
                        ? "OK · v1"
                        : "OK · v1"
                    : isIt
                      ? "In esecuzione"
                      : "Running"}
              </span>
            </div>

            {entries.length === 0 ? (
              <p className="py-3 text-xs leading-relaxed text-[#615D59]">
                {isIt
                  ? "Premi Avvia robot per vedere cosa accade quando il portale rinomina menu, colonne e sposta il download."
                  : "Click Run robot to watch what happens when the portal renames menus, columns, and moves the download button."}
              </p>
            ) : (
              <ol className="space-y-2.5">
                {entries.map((entry, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs">
                    <span className="font-mono text-xs text-[var(--ink-subtle)] pt-0.5 tabular-nums shrink-0">
                      {entry.time}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-semibold leading-snug ${
                          entry.kind === "warn"
                            ? "text-[#A83930]"
                            : entry.kind === "ok"
                              ? "text-[#086759]"
                              : entry.kind === "fix"
                                ? "text-[#0066C4]"
                                : "text-[#191918]"
                        }`}
                      >
                        {entry.label}
                      </p>
                      <p className="text-[#615D59] leading-snug">
                        {entry.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#E6E4DF] flex items-center justify-between text-xs text-[#615D59] tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <FileText className="h-3.5 w-3.5 text-[var(--ink-subtle)]" />
              {phase === "done"
                ? isIt
                  ? "14 PDF consegnati"
                  : "14 PDFs delivered"
                : isIt
                  ? "0 consegnati"
                  : "0 delivered"}
            </span>
            {portal === "v2" && phase === "done" && (
              <span className="font-mono text-caption text-[#086759]">
                conf. 0,94
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
