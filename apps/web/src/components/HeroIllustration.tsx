"use client";

import React from "react";
import { Check, MousePointerClick } from "lucide-react";

/**
 * Hero visual: a portal changes, the robot finds the new button and verifies
 * the result. Built from real UI primitives (no mascot) so it matches the app.
 */
export function HeroIllustration({ isIt }: { isIt: boolean }) {
  return (
    <div className="w-full max-w-[420px] select-none notion-frame rounded-xl bg-white" aria-hidden="true">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-[#EAE9E6] px-4 py-2.5">
        <span className="size-2 rounded-full bg-[#EAE9E6]" />
        <span className="size-2 rounded-full bg-[#EAE9E6]" />
        <span className="size-2 rounded-full bg-[#EAE9E6]" />
        <span className="ml-2 truncate rounded bg-[#F6F5F4] px-2 py-0.5 font-mono text-[11px] text-[#615D59]">
          fornitori.esselunga-demo.it
        </span>
      </div>

      <div className="space-y-3 p-4">
        {/* Before */}
        <div className="rounded-lg border border-[#EAE9E6] p-3">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-[#615D59]">
            <span>{isIt ? "Portale v1" : "Portal v1"}</span>
            <span className="rounded bg-[#FDECEA] px-1.5 py-0.5 normal-case text-[#B3261E]">
              {isIt ? "Pulsante non trovato" : "Button not found"}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-[#191918]">{isIt ? "Note di credito" : "Credit notes"}</span>
            <span className="rounded border border-dashed border-[#B3261E] px-2 py-1 font-mono text-[11px] text-[#B3261E] line-through">
              #btn-download
            </span>
          </div>
        </div>

        {/* Repair arrow */}
        <div className="flex items-center gap-2 pl-3 text-[12px] font-semibold text-[#0061B8]">
          <span className="h-5 w-px bg-[#0066C4]" />
          <MousePointerClick className="size-4" />
          {isIt ? "Il robot cerca il nuovo percorso" : "Robot finds the new path"}
        </div>

        {/* After */}
        <div className="rounded-lg border border-[#0066C4] bg-[#EBF5FE] p-3">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-[#0061B8]">
            <span>{isIt ? "Portale v2" : "Portal v2"}</span>
            <span className="rounded bg-white px-1.5 py-0.5 normal-case">
              {isIt ? "Riparato" : "Repaired"}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-[#191918]">{isIt ? "Documenti contabili" : "Accounting documents"}</span>
            <span className="rounded bg-[#0066C4] px-2 py-1 font-mono text-[11px] text-white">
              [data-action=pdf]
            </span>
          </div>
        </div>

        {/* Verification */}
        <div className="flex items-center gap-2 border-t border-[#EAE9E6] pt-3 text-sm font-semibold text-[#191918]">
          <span className="grid size-5 place-items-center rounded-full bg-[#0066C4] text-white">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          {isIt ? "3 documenti su 3 verificati" : "3 of 3 documents verified"}
        </div>
      </div>
    </div>
  );
}
