"use client";

import React, { useState } from "react";
import { CheckCircle2, History, RotateCcw } from "lucide-react";
import { Locale } from "@/lib/landing-copy";

export function RepairHistorySection({ locale }: { locale: Locale }) {
  const isIt = locale === "it";
  const [selectedVersion, setSelectedVersion] = useState<"v1" | "v2">("v2");

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Version timeline */}
      <div className="lg:col-span-5 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
          <History className="h-4 w-4" />
          {isIt ? "Storico versioni JSON" : "Versioned JSON history"}
        </div>

        <h2 className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111827]">
          {isIt ? "Ogni riparazione è tracciata." : "Every fix is tracked."}{" "}
          <span className="italic text-[#2563EB]">
            {isIt ? "Mai una scatola nera." : "Never a black box."}
          </span>
        </h2>

        <p className="text-[15px] leading-[1.65] text-[#4B5563]">
          {isIt
            ? "Ogni robot è salvato come JSON versionato nel database. Puoi leggere la nota di riparazione in italiano o inglese, confrontare i selettori prima/dopo e ripristinare una versione precedente con un clic."
            : "Every robot is stored as versioned JSON in the database. Read each plain-language IT/EN repair note, compare selectors before and after, and roll back to any version in one click."}
        </p>

        <div className="pt-2 space-y-2.5">
          <button
            type="button"
            onClick={() => setSelectedVersion("v2")}
            className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition cursor-pointer ${
              selectedVersion === "v2"
                ? "border-[#2563EB] bg-white shadow-xs"
                : "border-[#E5E7EB] bg-white/60 hover:bg-white"
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#111827]">
                  v2 · {isIt ? "Attiva" : "Active"}
                </span>
                <span className="rounded bg-[#E6F4F1] px-1.5 py-0.5 text-[10px] font-semibold text-[#0F7B6C]">
                  self_repair
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6B7280]">
                {isIt ? "21 dic · 07:00 · confidenza 0,94" : "Dec 21 · 07:00 · confidence 0.94"}
              </p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-[#0F7B6C]" />
          </button>

          <button
            type="button"
            onClick={() => setSelectedVersion("v1")}
            className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition cursor-pointer ${
              selectedVersion === "v1"
                ? "border-[#2563EB] bg-white shadow-xs"
                : "border-[#E5E7EB] bg-white/60 hover:bg-white"
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#111827]">
                  v1 · {isIt ? "Archiviata" : "Archived"}
                </span>
                <span className="rounded bg-[#F4F6FA] px-1.5 py-0.5 text-[10px] font-semibold text-[#4B5563]">
                  user
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6B7280]">
                {isIt ? "12 nov · Creazione iniziale template GDO" : "Nov 12 · Initial GDO template"}
              </p>
            </div>
            <RotateCcw className="h-4 w-4 text-[#6B7280]" />
          </button>
        </div>
      </div>

      {/* Right: Repair note & selector diff card */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_12px_36px_-16px_rgba(17,24,39,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#FAFBFD] px-5 py-3.5">
            <span className="font-mono text-xs font-semibold text-[#111827]">
              {selectedVersion === "v2"
                ? "repair_note · SuperMercati Demo (v1 → v2)"
                : "robot_version · SuperMercati Demo (v1)"}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                selectedVersion === "v2"
                  ? "bg-[#E6F4F1] text-[#0F7B6C]"
                  : "bg-[#F4F6FA] text-[#4B5563]"
              }`}
            >
              {selectedVersion === "v2"
                ? isIt
                  ? "Verificata su 3 documenti"
                  : "Verified on 3 documents"
                : isIt
                  ? "Pronta per rollback"
                  : "Ready for rollback"}
            </span>
          </div>

          <div className="p-6 space-y-5">
            {selectedVersion === "v2" ? (
              <>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFF] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {isIt ? "Nota di riparazione (IT)" : "Repair note (EN)"}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[#111827]">
                    {isIt
                      ? "«Il portale ha rinominato \"Note di credito\" in \"Documenti contabili\" e spostato il pulsante PDF nel menu di riga. Nuovo percorso individuato, testato in sandbox su 3 documenti e applicato automaticamente.»"
                      : "“The portal renamed ‘Note di credito’ to ‘Documenti contabili’ and moved the PDF button inside the row menu. New path found, verified in sandbox on 3 documents, and applied automatically.”"}
                  </p>
                </div>

                <div className="rounded-lg border border-[#E5E7EB] bg-[#111827] p-4 font-mono text-xs leading-relaxed overflow-x-auto">
                  <div className="text-[#FCA5A5]">
                    - primary: &quot;nav a:has-text(&apos;Note di credito&apos;)&quot;
                  </div>
                  <div className="text-[#86EFAC] mt-1">
                    + primary: &quot;nav a[data-nav=&apos;doc-contabili&apos;]&quot;
                  </div>
                  <div className="text-[#93C5FD] mt-1">
                    + fallback: &quot;getByRole(&apos;link&apos;, &#123; name: /Documenti contabili/i &#125;)&quot;
                  </div>
                </div>

                <dl className="grid grid-cols-3 gap-3 border-t border-[#E5E7EB] pt-4 text-xs tabular-nums">
                  <div>
                    <dt className="text-[#6B7280]">{isIt ? "Confidenza IA" : "AI confidence"}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#111827]">0.94 / 1.00</dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280]">{isIt ? "Soglia policy" : "Policy gate"}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#0F7B6C]">≥ 0.80 PASS</dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280]">{isIt ? "Dati oscurati" : "Data masked"}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#111827]">PII + input</dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                  {isIt
                    ? "Versione originale creata dal template GDO. Utilizzava i selettori della grafica precedente (menu «Note di credito» e pulsante Download diretto in riga)."
                    : "Original version created from the GDO template, using the previous layout selectors (‘Note di credito’ menu and direct row Download button)."}
                </p>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F4F6FA] p-4 font-mono text-xs leading-relaxed text-[#374151] overflow-x-auto">
                  {`{
  "step": 2,
  "action": "click",
  "intent": "open credit notes list",
  "primarySelector": "nav a:has-text('Note di credito')",
  "expectedState": "table.credit-notes"
}`}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
