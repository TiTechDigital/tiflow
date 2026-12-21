"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldAlert, Sparkles, Zap } from "lucide-react";
import { Locale } from "@/lib/landing-copy";

export function ArchitectureShowcase({ locale }: { locale: Locale }) {
  const isIt = locale === "it";
  const [active, setActive] = useState<number>(0);

  const steps = isIt
    ? [
        {
          num: "01",
          title: "Esegue i passi salvati, senza IA",
          desc: "Ogni robot è una sequenza JSON versionata di azioni Playwright (goto, click, fill, download, extractTable) con selettori primari e di riserva. Nei giorni normali non chiama alcun modello IA: parte puntuale, finisce in pochi secondi e costa quasi zero.",
          icon: Zap,
          badge: "Deterministico · 0 token",
          previewTitle: "Esecuzione programmata · 07:00",
          lines: [
            { tag: "SESSION", text: "cookie_state.enc caricato (AES-256-GCM)", color: "text-[#0F7B6C]" },
            { tag: "CLICK", text: "nav a[data-nav='note-credito'] → OK (180ms)", color: "text-[#111827]" },
            { tag: "DOWNLOAD", text: "14 PDF + export_dicembre.csv salvati", color: "text-[#111827]" },
            { tag: "CHECK", text: "output_check: 14 doc ≈ baseline 14 → OK", color: "text-[#0F7B6C]" },
          ],
          footer: "Tempo totale: 2,4s · Chiamate IA: 0",
        },
        {
          num: "02",
          title: "Doppio allarme: pagina + output",
          desc: "Tiflow non si accontenta di verificare che un clic sia andato a buon fine. Controlla sia la struttura della pagina (page check) sia la qualità del risultato finale (output check): se raccoglie 0 documenti invece dei soliti 14, o mancano colonne attese, scatta subito l'allarme.",
          icon: ShieldAlert,
          badge: "Page check + Output check",
          previewTitle: "Rilevazione anomalia · v1",
          lines: [
            { tag: "PAGE", text: "atteso: 'Note di credito' → NON TROVATO", color: "text-[#C4554D]" },
            { tag: "OUTPUT", text: "documenti attesi: ~14 · trovati: 0", color: "text-[#C4554D]" },
            { tag: "ACTION", text: "consegna bloccata per proteggere la contabilità", color: "text-[#92400E]" },
            { tag: "QUEUE", text: "avvio modulo self-repair con screenshot mascherato", color: "text-[#2563EB]" },
          ],
          footer: "Zero file parziali o corrotti consegnati",
        },
        {
          num: "03",
          title: "Ripara in sandbox o mette in pausa",
          desc: "Maschera password, campi input e dati personali prima di chiamare l'IA. Il modello propone il nuovo selettore in JSON strutturato. Tiflow lo testa in dry-run (senza consegnare nulla): se confidenza ≥ 0,80 e controlli ok salva la nuova versione; altrimenti mette il robot in pausa.",
          icon: Sparkles,
          badge: "Confidenza ≥ 0,80 · Mai alla cieca",
          previewTitle: "Validazione sandbox · v1 → v2",
          lines: [
            { tag: "MASK", text: "input[type=password], P.IVA e email oscurati", color: "text-[#6B7280]" },
            { tag: "PROPOSE", text: "a[data-nav='doc-contabili'] (conf. 0,94)", color: "text-[#2563EB]" },
            { tag: "DRY-RUN", text: "3/3 documenti verificati · 4 colonne OK", color: "text-[#0F7B6C]" },
            { tag: "POLICY", text: "0,94 ≥ 0,80 → salva v2 e registra nota IT/EN", color: "text-[#0F7B6C]" },
          ],
          footer: "Versione v1 conservata per rollback in 1 clic",
        },
      ]
    : [
        {
          num: "01",
          title: "Runs saved steps, zero AI",
          desc: "Every robot is a versioned JSON sequence of Playwright actions (goto, click, fill, download, extractTable) with primary and fallback selectors. On normal days it never calls an AI model: fast, predictable, and nearly free.",
          icon: Zap,
          badge: "Deterministic · 0 tokens",
          previewTitle: "Scheduled run · 07:00",
          lines: [
            { tag: "SESSION", text: "cookie_state.enc loaded (AES-256-GCM)", color: "text-[#0F7B6C]" },
            { tag: "CLICK", text: "nav a[data-nav='note-credito'] → OK (180ms)", color: "text-[#111827]" },
            { tag: "DOWNLOAD", text: "14 PDFs + export_december.csv saved", color: "text-[#111827]" },
            { tag: "CHECK", text: "output_check: 14 docs ≈ baseline 14 → OK", color: "text-[#0F7B6C]" },
          ],
          footer: "Total time: 2.4s · AI calls: 0",
        },
        {
          num: "02",
          title: "Dual alarm: page + output",
          desc: "Tiflow doesn't just check if a click succeeded. It validates both page structure (page check) and final output quality (output check): 0 documents instead of ~14 or missing columns immediately triggers an alarm.",
          icon: ShieldAlert,
          badge: "Page check + Output check",
          previewTitle: "Anomaly detected · v1",
          lines: [
            { tag: "PAGE", text: "expected: 'Note di credito' → NOT FOUND", color: "text-[#C4554D]" },
            { tag: "OUTPUT", text: "expected docs: ~14 · found: 0", color: "text-[#C4554D]" },
            { tag: "ACTION", text: "delivery halted to protect accounting data", color: "text-[#92400E]" },
            { tag: "QUEUE", text: "launching self-repair with masked screenshot", color: "text-[#2563EB]" },
          ],
          footer: "Zero partial or corrupted files delivered",
        },
        {
          num: "03",
          title: "Sandbox repair or safe pause",
          desc: "Masks passwords, input fields, and personal data before calling AI. The model returns structured JSON. Tiflow tests it in dry-run mode (no delivery): if confidence ≥ 0.80 and checks pass it saves a new version; otherwise it pauses safely.",
          icon: Sparkles,
          badge: "Confidence ≥ 0.80 · Never guesses",
          previewTitle: "Sandbox validation · v1 → v2",
          lines: [
            { tag: "MASK", text: "input[type=password], tax ID & email masked", color: "text-[#6B7280]" },
            { tag: "PROPOSE", text: "a[data-nav='doc-contabili'] (conf. 0.94)", color: "text-[#2563EB]" },
            { tag: "DRY-RUN", text: "3/3 documents verified · 4 columns OK", color: "text-[#0F7B6C]" },
            { tag: "POLICY", text: "0.94 ≥ 0.80 → save v2 & log IT/EN note", color: "text-[#0F7B6C]" },
          ],
          footer: "Version v1 kept for 1-click rollback",
        },
      ];

  const current = steps[active];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Interactive step selector */}
      <div className="lg:col-span-6 space-y-3">
        {steps.map((s, idx) => {
          const isActive = idx === active;
          const Icon = s.icon;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActive(idx)}
              className={`w-full text-left rounded-xl border p-5 transition-all cursor-pointer ${
                isActive
                  ? "border-[#2563EB] bg-[#F8FAFF] shadow-xs"
                  : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#F4F6FA] text-[#4B5563]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                      {s.num}
                    </span>
                    <h3 className="text-[16px] font-bold text-[#111827]">
                      {s.title}
                    </h3>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#4B5563]">
                {s.desc}
              </p>
              <div className="mt-3 inline-flex rounded-md bg-[#F4F6FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#374151]">
                {s.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live preview panel synced to active step */}
      <div className="lg:col-span-6 lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_12px_36px_-14px_rgba(17,24,39,0.12)]">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F4F6FA] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="ml-2 font-mono text-xs font-medium text-[#4B5563]">
                {current.previewTitle}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#2563EB]">
              step {current.num}/03
            </span>
          </div>

          <div className="p-6 space-y-3.5 min-h-[250px] flex flex-col justify-between">
            <div className="space-y-3">
              {current.lines.map((line) => (
                <div
                  key={line.tag}
                  className="grid grid-cols-[78px_1fr] items-baseline gap-3 rounded-lg border border-[#F1F3F5] bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-xs"
                >
                  <span className="text-[10px] font-semibold text-[#6B7280]">
                    {line.tag}
                  </span>
                  <span className={line.color}>{line.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-[#E5E7EB] pt-4 text-xs font-medium text-[#374151]">
              <CheckCircle2 className="h-4 w-4 text-[#0F7B6C] shrink-0" />
              <span>{current.footer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
