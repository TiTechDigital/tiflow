"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function PrivacyPage() {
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
              {isIt ? "App" : "App"}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <article className="rounded-xl border border-[#EAE9E6] bg-white p-6 sm:p-10 space-y-8">
          <div className="space-y-2 border-b border-[#F1F0EE] pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066C4]">
              <Shield className="h-4 w-4" />
              <span>GDPR · EU Data Residency</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
              {isIt ? "Informativa Privacy" : "Privacy Policy"}
            </h1>
            <p className="text-sm text-[#615D59]">
              {isIt
                ? "Ultimo aggiornamento: dicembre 2026 · Titolare: TiTech Digital, Corso Risorgimento 8, 28100 Novara (NO)"
                : "Last updated: December 2026 · Data Controller: TiTech Digital, Corso Risorgimento 8, 28100 Novara (NO), Italy"}
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "1. Dati trattati e finalità" : "1. Data processed and purpose"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "Tiflow raccoglie esclusivamente documenti contabili e reportistica fornitori (note di credito, premi, deduzioni, CSV/PDF) dai portali GDO espressamente autorizzati dal cliente tramite mandato scritto. Non tratta integrazioni bancarie PSD2 né fatture elettroniche transitate su SdI."
                : "Tiflow only collects accounting documents and supplier reports (credit notes, rebates, deductions, CSV/PDF) from GDO portals explicitly authorized by the client via written mandate. It does not handle PSD2 bank integrations or SdI e-invoices."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "2. Sessioni cifrate e mascheramento PII" : "2. Encrypted sessions & PII masking"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "I cookie e lo stato sessione approvati dal cliente sono conservati cifrati a riposo con AES-256. Prima di inviare qualsiasi schermata o frammento DOM al modello AI per la riparazione automatica, i campi password e i dati personali evidenti vengono mascherati."
                : "Client-approved cookies and session state are stored encrypted at rest using AES-256. Before sending any screenshot or DOM snippet to the AI model for self-repair, password fields and obvious personal data are masked."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "3. Hosting nell'Unione Europea" : "3. European Union hosting"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "L'infrastruttura di produzione prevista (database, code, storage S3-compatibile e worker browser) risiede esclusivamente in data center nell'Unione Europea, in conformità al Regolamento (UE) 2016/679 (GDPR)."
                : "Production infrastructure (database, queues, S3-compatible storage, and browser workers) is hosted exclusively in European Union data centers in compliance with Regulation (EU) 2016/679 (GDPR)."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "4. Contatti e diritti dell'interessato" : "4. Contact & data subject rights"}
            </h2>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? "Per esercitare i diritti previsti dagli artt. 15–22 GDPR o richiedere il DPA completo, scrivi a info@titechdigital.it o chiama +39 350 9205365."
                : "To exercise rights under Articles 15–22 GDPR or request the full DPA, email info@titechdigital.it or call +39 350 9205365."}
            </p>
          </section>

          <div className="border-t border-[#F1F0EE] pt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-subtle)]">
            <span>TiTech Digital · Novara (NO), Italy</span>
            <Link href="/terms" className="font-semibold text-[#0066C4] hover:underline">
              {isIt ? "Termini di servizio & Mandato →" : "Terms of Service & Mandate →"}
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
