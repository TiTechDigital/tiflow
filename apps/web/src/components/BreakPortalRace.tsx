"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  MoreVertical,
  RotateCcw,
  Zap,
} from "lucide-react";
import { Locale } from "@/lib/landing-copy";

type Stage = "v1" | "mutating" | "racing" | "done";

const ROWS = [
  { id: "NC-2025/0418", date: "18 dic", amount: "2.410,00 €" },
  { id: "NC-2025/0419", date: "19 dic", amount: "890,50 €" },
];

export function BreakPortalRace({ locale }: { locale: Locale }) {
  const isIt = locale === "it";
  const [stage, setStage] = useState<Stage>("v1");
  const [step, setStep] = useState<number>(0);

  const triggerBreak = () => {
    setStep(0);
    setStage("mutating");
  };

  const resetToV1 = () => {
    setStep(0);
    setStage("v1");
  };

  useEffect(() => {
    if (stage === "mutating") {
      const t = setTimeout(() => {
        setStage("racing");
        setStep(1);
      }, 650);
      return () => clearTimeout(t);
    }

    if (stage === "racing") {
      const delays = [0, 650, 850, 950, 800, 600];
      if (step < 5) {
        const t = setTimeout(() => setStep((s) => s + 1), delays[step] || 750);
        return () => clearTimeout(t);
      } else {
        setStage("done");
      }
    }
  }, [stage, step]);

  const isV2 = stage !== "v1";
  const classicFailed = (stage === "racing" && step >= 2) || stage === "done";
  const tiflowDone = stage === "done";

  return (
    <div
      id="simulazione"
      className="mx-auto w-full max-w-5xl rounded-xl border border-[#E2E1DD] bg-white shadow-[0_12px_40px_-16px_rgba(25,25,24,0.12)] overflow-hidden"
    >
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE9E6] bg-[#FAF9F7] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 text-xs font-mono text-[#615D59]">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isV2 ? "bg-[#C4554D]" : "bg-[#0F7B6C]"
            }`}
          />
          <span>
            fornitori.supermercatidemo.it/{isV2 ? "documenti-contabili" : "note-credito"}
          </span>
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
              isV2
                ? "bg-[#FDF2F0] text-[#C4554D] border border-[#F5D0C9]"
                : "bg-[#E6F4F1] text-[#0F7B6C] border border-[#C2E3DC]"
            }`}
          >
            {isV2 ? "v2" : "v1"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {stage !== "v1" && (
            <button
              type="button"
              onClick={resetToV1}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DEDCD6] bg-white px-3 py-1.5 text-xs font-medium text-[#615D59] hover:text-[#191918] hover:border-[#191918] transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isIt ? "Torna a v1" : "Reset v1"}
            </button>
          )}
          <button
            type="button"
            onClick={triggerBreak}
            disabled={stage === "mutating" || stage === "racing"}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#191918] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0075DE] disabled:opacity-60 cursor-pointer"
          >
            {stage === "mutating" || stage === "racing" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {isIt ? "Esecuzione..." : "Running..."}
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5" />
                {stage === "done"
                  ? isIt
                    ? "Ripeti cambio v1 → v2"
                    : "Replay v1 → v2 change"
                  : isIt
                    ? "Simula cambio portale (v1 → v2)"
                    : "Break portal (v1 → v2)"}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live mutating mini supplier portal strip */}
      <div className="border-b border-[#EAE9E6] bg-white px-4 py-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Sidebar menu item that mutates */}
          <div className="sm:w-52 shrink-0 space-y-1.5 rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] p-2.5">
            <div className="px-2 text-[11px] font-medium text-[#918C86]">
              SuperMercati Demo
            </div>
            <div
              className={`flex items-center justify-between rounded-[5px] px-2.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                isV2
                  ? step >= 3
                    ? "bg-[#EBF5FE] text-[#0075DE] ring-1 ring-[#0075DE]"
                    : "bg-[#FDF2F0] text-[#C4554D] ring-1 ring-[#E8B4AC]"
                  : "bg-white text-[#191918] border border-[#E6E4DF]"
              }`}
            >
              <span>{isV2 ? "Documenti contabili" : "Note di credito"}</span>
              {isV2 && step >= 3 && (
                <span className="font-mono text-[9px] uppercase">v2 ok</span>
              )}
            </div>
          </div>

          {/* Mini table preview that mutates */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-[#EAE9E6] text-[11px] text-[#918C86]">
                  <th className="py-1 pr-3 font-medium">ID</th>
                  <th className="py-1 pr-3 font-medium">{isIt ? "Data" : "Date"}</th>
                  <th className="py-1 pr-3 text-right font-medium">
                    {isV2 ? "Totale netto" : "Importo"}
                  </th>
                  <th className="py-1 pl-2 text-right font-medium w-20">
                    {isIt ? "Azione" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F2EF]">
                {ROWS.map((r) => (
                  <tr key={r.id}>
                    <td className="py-1.5 pr-3 font-mono text-[11px] text-[#191918]">
                      {r.id}
                    </td>
                    <td className="py-1.5 pr-3 text-[#615D59]">{r.date}</td>
                    <td className="py-1.5 pr-3 text-right text-[#191918]">
                      {r.amount}
                    </td>
                    <td className="py-1.5 pl-2 text-right">
                      {isV2 ? (
                        <span className="inline-flex items-center justify-center rounded border border-[#E2E1DD] p-0.5 text-[#615D59]">
                          <MoreVertical className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0075DE]">
                          <Download className="h-3 w-3" />
                          PDF
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {isV2 && (
              <div className="mt-2.5 flex items-center justify-between rounded-md border border-[#E6E4DF] bg-[#FAF9F7] px-3 py-1.5 text-[11px] text-[#615D59]">
                <span>
                  {isIt
                    ? "Nuovo banner cookie apparso · colonna rinominata · download spostato in ⋮"
                    : "New cookie banner appeared · column renamed · download moved to ⋮"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side-by-side Race: Classic RPA vs Tiflow */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EAE9E6]">
        {/* LEFT: Classic RPA */}
        <div className="flex flex-col justify-between bg-[#FCFCFB] p-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Robot tradizionale (selettori fissi)" : "Classic RPA (fixed selectors)"}
              </span>
              {classicFailed ? (
                <span className="inline-flex items-center gap-1 rounded bg-[#FDF2F0] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C4554D]">
                  <AlertCircle className="h-3 w-3" />
                  FAILED
                </span>
              ) : (
                <span className="font-mono text-[10px] text-[#918C86]">
                  {stage === "v1" ? "v1 OK" : "RUNNING"}
                </span>
              )}
            </div>

            {stage === "v1" ? (
              <div className="rounded-lg border border-[#EAE9E6] bg-white p-3.5 font-mono text-[11px] leading-relaxed text-[#615D59]">
                <div className="text-[#0F7B6C]">✓ click &apos;a:has-text(&quot;Note di credito&quot;)&apos;</div>
                <div className="text-[#0F7B6C]">✓ download 14 PDF</div>
              </div>
            ) : classicFailed ? (
              <div className="rounded-lg border border-[#F2CBC4] bg-[#FDF2F0] p-3.5 font-mono text-[11px] leading-relaxed text-[#9C2F27]">
                <div className="font-semibold">
                  TimeoutError: waiting for locator failed
                </div>
                <div className="mt-1 opacity-90">
                  locator(&apos;a:has-text(&quot;Note di credito&quot;)&apos;) not found after 30000ms
                </div>
                <div className="mt-2 text-[10px] text-[#9C2F27]/80">
                  {isIt
                    ? "→ Serve un intervento manuale dello sviluppatore."
                    : "→ Requires manual developer fix."}
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-[#EAE9E6] bg-white p-3.5 font-mono text-[11px] text-[#615D59]">
                waiting for locator(&apos;a:has-text(&quot;Note di credito&quot;)&apos;)...
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE9E6] flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="text-[#918C86]">
              {isIt ? "Documenti raccolti" : "Documents"}
            </span>
            <span
              className={`font-semibold ${
                classicFailed ? "text-[#C4554D]" : "text-[#191918]"
              }`}
            >
              {stage === "v1" ? "14 / 14 PDF" : classicFailed ? "0 / 14 PDF" : "—"}
            </span>
          </div>
        </div>

        {/* RIGHT: Tiflow */}
        <div className="flex flex-col justify-between bg-white p-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#191918]">
                Tiflow ({isIt ? "auto-riparante" : "self-repair"})
              </span>
              {tiflowDone ? (
                <span className="inline-flex items-center gap-1 rounded bg-[#E6F4F1] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F7B6C]">
                  <CheckCircle2 className="h-3 w-3" />
                  REPAIRED · v2
                </span>
              ) : stage === "v1" ? (
                <span className="font-mono text-[10px] text-[#0F7B6C]">
                  v1 OK · 0 AI calls
                </span>
              ) : (
                <span className="font-mono text-[10px] text-[#0075DE]">
                  {step <= 2
                    ? "PAGE CHECK ALARM"
                    : step === 3
                      ? "AI REPAIR"
                      : "SANDBOX DRY-RUN"}
                </span>
              )}
            </div>

            {stage === "v1" ? (
              <div className="rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] p-3.5 font-mono text-[11px] leading-relaxed text-[#615D59]">
                <div className="text-[#0F7B6C]">✓ step.click(&quot;Note di credito&quot;) [no AI]</div>
                <div className="text-[#0F7B6C]">✓ output_check: 14 docs, 4 columns</div>
              </div>
            ) : (
              <div className="rounded-lg border border-[#E2E1DD] bg-[#191918] p-3.5 font-mono text-[11px] leading-relaxed text-[#E7E5E4] space-y-1">
                {step >= 1 && (
                  <div className="text-[#F59E0B]">
                    ! alarm: page_check failed → pii_mask applied
                  </div>
                )}
                {step >= 3 && (
                  <div className="text-[#93C5FD]">
                    {`{"selector":"a[data-nav='doc-contabili']","confidence":0.94}`}
                  </div>
                )}
                {step >= 4 && (
                  <div className="text-[#6EE7B7]">
                    ✓ dry_run: 3/3 docs verified (policy ≥ 0.80)
                  </div>
                )}
                {tiflowDone && (
                  <div className="text-white/80">
                    ✓ saved version v2 · repair note logged
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE9E6] flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="text-[#918C86]">
              {isIt ? "Documenti raccolti" : "Documents"}
            </span>
            <span className="font-semibold text-[#0F7B6C]">
              {stage === "v1" || tiflowDone ? "14 / 14 PDF" : "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
