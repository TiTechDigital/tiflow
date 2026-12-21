"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, FileCheck2 } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function TermsPage() {
  const { state, setLocale } = useApp();
  const isIt = state.locale === "it";

  return (
    <div className="min-h-screen bg-[#F6F5F4] text-[#191918]">
      <header className="border-b border-[#EAE9E6] bg-white">
        <div className="mx-auto max-w-3xl px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-[-0.02em]">
            <TiflowLogo className="h-5 w-5" />
            <span>Tiflow</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-[5px] bg-[#F1F0EE] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLocale("it")}
                className={`rounded-[3px] px-2 py-0.5 cursor-pointer ${isIt ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"}`}
              >
                IT
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-[3px] px-2 py-0.5 cursor-pointer ${!isIt ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"}`}
              >
                EN
              </button>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#615D59] hover:text-[#191918]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              App
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <article className="rounded-xl border border-[#EAE9E6] bg-white p-6 sm:p-10 space-y-8">
          <div className="space-y-2 border-b border-[#F1F0EE] pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066C4]">
              <FileCheck2 className="h-4 w-4" />
              <span>{isIt ? "Termini & Mandato operativo" : "Terms & Operating Mandate"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
              {isIt ? "Termini di servizio" : "Terms of Service"}
            </h1>
            <p className="text-sm text-[#615D59]">
              {isIt
                ? "Ultimo aggiornamento: dicembre 2026 · TiTech Digital (Novara)"
                : "Last updated: December 2026 · TiTech Digital (Novara, Italy)"}
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "1. Obbligo di mandato scritto" : "1. Written mandate requirement"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "Nessun robot può essere eseguito senza che il cliente abbia confermato il mandato scritto per il singolo portale fornitori. La revoca del mandato sospende immediatamente tutti i robot collegati."
                : "No robot may run unless the client has confirmed the written mandate for that specific supplier portal. Revoking the mandate immediately pauses all linked robots."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "2. Politica di sicurezza self-repair" : "2. Self-repair safety policy"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "Le modifiche proposte automaticamente dall'AI vengono applicate solo dopo una prova in sandbox (dry-run) superata e con confidenza pari o superiore a 0,80. In caso contrario il robot viene messo in pausa e richiede approvazione manuale."
                : "AI-proposed fixes are applied only after passing a dry-run sandbox check with confidence ≥ 0.80. Otherwise the robot is paused and waits for manual review."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "3. Limitazioni di ambito" : "3. Scope limitations"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "Il servizio non include accesso a conti correnti bancari (PSD2), esecuzione pagamenti né invio/ricezione di fatture elettroniche tramite Sistema di Interscambio (SdI)."
                : "The service excludes access to bank accounts (PSD2), payment initiation, and sending or receiving e-invoices via Italy's SdI system."}
            </p>
          </section>

          <div className="border-t border-[#F1F0EE] pt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-subtle)]">
            <span>TiTech Digital · info@titechdigital.it</span>
            <Link href="/privacy" className="font-semibold text-[#0066C4] hover:underline">
              {isIt ? "Informativa Privacy →" : "Privacy Policy →"}
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
