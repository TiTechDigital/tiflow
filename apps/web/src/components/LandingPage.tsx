"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Ban,
  Building2,
  Check,
  FileSpreadsheet,
  FolderSync,
  KeyRound,
  Lock,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  Users,
  Webhook,
  EyeOff,
} from "lucide-react";
import { copy, Locale } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { BreakPortalRace } from "./BreakPortalRace";
import { ArchitectureShowcase } from "./ArchitectureShowcase";
import { RepairHistorySection } from "./RepairHistorySection";
import { DemoModal } from "./DemoModal";

export function LandingPage() {
  const [locale, setLocale] = useState<Locale>("it");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoOpen, setDemoOpen] = useState(false);

  const t = copy[locale];
  const isIt = locale === "it";

  const metrics = isIt
    ? [
        { value: "0", label: "chiamate IA nei giorni normali" },
        { value: "≥ 0,80", label: "confidenza minima per applicare un fix" },
        { value: "100%", label: "password e PII mascherati prima dell'IA" },
        { value: "AES-256", label: "crittografia a riposo delle sessioni" },
      ]
    : [
        { value: "0", label: "AI calls on normal days" },
        { value: "≥ 0.80", label: "minimum confidence to apply a fix" },
        { value: "100%", label: "passwords & PII masked before AI" },
        { value: "AES-256", label: "encryption at rest for sessions" },
      ];

  const deliveries = isIt
    ? [
        {
          icon: FolderSync,
          title: "Cartella / Storage S3",
          desc: "Archiviazione automatica di PDF, CSV ed Excel in cartelle ordinate per insegna e data (MinIO S3 in UE).",
        },
        {
          icon: Mail,
          title: "Email automatica",
          desc: "Invio immediato al tuo team amministrativo o allo studio con riepilogo dei documenti raccolti.",
        },
        {
          icon: Webhook,
          title: "Webhook contabile",
          desc: "Payload JSON firmato pronto per alimentare gestionali, ERP o pipeline interne di riconciliazione.",
        },
        {
          icon: ShieldCheck,
          title: "Audit log completo",
          desc: "Traccia ogni accesso, download, allarme e riparazione con timestamp e screenshot in caso di errore.",
        },
      ]
    : [
        {
          icon: FolderSync,
          title: "Folder / S3 storage",
          desc: "Automatic archiving of PDFs, CSVs, and Excel files organized by retail chain and date (EU S3 / MinIO).",
        },
        {
          icon: Mail,
          title: "Email delivery",
          desc: "Instant summary email sent to your finance team or external accounting firm after every run.",
        },
        {
          icon: Webhook,
          title: "Accounting webhook",
          desc: "Signed JSON payloads ready to plug into accounting software, ERPs, or internal reconciliation flows.",
        },
        {
          icon: ShieldCheck,
          title: "Full audit log",
          desc: "Every login, download, alarm, and repair recorded with timestamps and failure screenshots.",
        },
      ];

  const securityIcons = [KeyRound, Lock, ShieldCheck, EyeOff];

  const faqItems = isIt
    ? [
        ...t.faq.items,
        {
          q: "Come faccio rollback se voglio tornare alla versione precedente di un robot?",
          a: "Ogni robot è salvato come JSON versionato. Dalla pagina di dettaglio vedi lo storico completo (v1, v2, v3…), confronti i selettori e ripristini una versione precedente con un solo clic.",
        },
      ]
    : [
        ...t.faq.items,
        {
          q: "How do I roll back to an earlier robot version?",
          a: "Every robot is saved as versioned JSON. From the robot detail view you can inspect full history (v1, v2, v3…), compare selectors, and restore any prior version in one click.",
        },
      ];

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#F1F3F5]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <TiflowLogo className="h-7 w-7" />
            <span className="text-[19px] font-bold tracking-[-0.025em] text-[#111827]">
              Tiflow
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#4B5563]">
            <a href="#demo" className="hover:text-[#111827] transition-colors">
              Demo
            </a>
            <a href="#funzionamento" className="hover:text-[#111827] transition-colors">
              {isIt ? "Come funziona" : "How it works"}
            </a>
            <a href="#sicurezza" className="hover:text-[#111827] transition-colors">
              {isIt ? "Sicurezza" : "Security"}
            </a>
            <a href="#prezzi" className="hover:text-[#111827] transition-colors">
              {isIt ? "Prezzi" : "Pricing"}
            </a>
            <a href="#faq" className="hover:text-[#111827] transition-colors">
              FAQ
            </a>
            <a href="#contatti" className="hover:text-[#111827] transition-colors">
              {isIt ? "Contatti" : "Contact"}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold">
              <button
                type="button"
                onClick={() => setLocale("it")}
                className={`cursor-pointer transition-colors ${
                  locale === "it" ? "text-[#111827]" : "text-[#9CA3AF] hover:text-[#111827]"
                }`}
              >
                IT
              </button>
              <span className="text-[#D1D5DB]">/</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`cursor-pointer transition-colors ${
                  locale === "en" ? "text-[#111827]" : "text-[#9CA3AF] hover:text-[#111827]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="rounded-lg bg-[#111827] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#1F2937] cursor-pointer"
            >
              {isIt ? "Parliamone" : "Let's talk"}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h1 className="font-serif text-[48px] sm:text-[62px] lg:text-[68px] font-normal leading-[1.03] tracking-[-0.025em] text-[#111827]">
                {isIt ? "Il portale cambia." : "The portal changes."}
                <br />
                <span className="italic text-[#2563EB]">
                  {isIt ? "Il lavoro continua." : "Work keeps moving."}
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-[17px] sm:text-[18px] leading-[1.6] text-[#4B5563]">
                {isIt
                  ? "Tiflow scarica note di credito, prospetti dei premi e dettagli delle trattenute dai portali GDO senza API. Se cambia un pulsante, verifica la correzione prima di ripartire."
                  : "Tiflow downloads credit notes, rebate statements, and deduction details from API-free retail portals. If a button moves, it verifies the fix before continuing."}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                >
                  {isIt ? "Prova la demo" : "Try the demo"}
                  <ArrowDown className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center gap-1 border-b border-[#111827] pb-0.5 text-[14px] font-medium text-[#111827] transition hover:text-[#2563EB] hover:border-[#2563EB] cursor-pointer"
                >
                  {isIt ? "Parla con TiTech" : "Talk to TiTech"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <HeroIllustration />
            </div>
          </div>
        </section>

        {/* 2. Document scope strip */}
        <section className="border-y border-[#E5E7EB] bg-[#FAFBFD] py-7">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] shrink-0">
              {isIt ? "Progettato per portali fornitori GDO" : "Built for retail supplier portals"}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {t.strip.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#374151]"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#2563EB]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Live interactive Demo Band */}
        <section id="demo" className="border-b border-[#E5E7EB] bg-[#F4F6FA] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-[34px] sm:text-[44px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111827]">
                  {isIt ? "E se il pulsante cambia?" : "What if the button moves?"}
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] text-[#4B5563]">
                  {isIt
                    ? "Premi «Simula cambio portale» e confronta un robot tradizionale a selettori fissi con Tiflow sulla stessa pagina v2."
                    : "Click “Break portal” and compare a classic fixed-selector bot against Tiflow on the exact same v2 page."}
                </p>
              </div>
            </div>

            <BreakPortalRace locale={locale} />
          </div>
        </section>

        {/* 4. Engineering Guarantee Metrics */}
        <section className="border-b border-[#E5E7EB] bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m) => (
              <div key={m.label}>
                <p className="font-serif text-[36px] sm:text-[42px] leading-none text-[#111827] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-snug">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Interactive 3-step Architecture Showcase */}
        <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-[34px] sm:text-[44px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111827]">
              {isIt ? "Veloce nei giorni normali." : "Fast on normal days."}{" "}
              <span className="italic text-[#2563EB]">
                {isIt ? "Prudente quando serve." : "Cautious when it counts."}
              </span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#4B5563]">
              {isIt
                ? "Clicca su ciascuna fase per vedere esattamente cosa esegue il motore Tiflow dietro le quinte."
                : "Click each phase to inspect exactly what the Tiflow engine runs under the hood."}
            </p>
          </div>

          <ArchitectureShowcase locale={locale} />
        </section>

        {/* 6. Repair History & Rollback Showcase */}
        <section className="border-y border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RepairHistorySection locale={locale} />
          </div>
        </section>

        {/* 7. Built for Two Real Buyers */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
              {isIt ? "Costruito per chi lavora davvero con la GDO." : "Built for teams dealing with retail portals."}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFBFD] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF5FE] text-[#2563EB]">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-[26px] text-[#111827]">
                  {isIt ? "PMI e produttori agroalimentari" : "SMEs & food producers"}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
                  {isIt
                    ? "Basta accedere a 5 portali diversi ogni lunedì mattina per scaricare note di credito, premi fine anno, addebiti promozionali e report sell-out. Zero contestazioni perse per ritardi."
                    : "Stop signing into 5 different supplier portals every Monday morning for credit notes, year-end rebates, deductions, and sell-out reports."}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#374151]">
                  {(isIt
                    ? [
                        "Esecuzione automatica alle 07:00 o settimanale",
                        "Consegna ordinata in cartella condivisa o email",
                        "Allarme immediato se mancano documenti attesi",
                      ]
                    : [
                        "Scheduled daily at 07:00 or weekly runs",
                        "Organized delivery to shared folder or email",
                        "Immediate alert if expected files are missing",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline self-start cursor-pointer"
              >
                {isIt ? "Richiedi pilota per la tua azienda" : "Request a company pilot"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#111827] bg-[#111827] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#93C5FD]">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-[26px] text-white">
                  {isIt ? "Studi commercialisti" : "Accounting firms"}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-white/75">
                  {isIt
                    ? "Gestisci decine di clienti fornitori GDO da una sola dashboard. Mandato scritto separato per ciascuna azienda, webhook verso il tuo gestionale e zero solleciti manuali a fine mese."
                    : "Manage dozens of retail-supplier clients from one dashboard. Separate written mandate per client, webhooks into your software, zero chasing files at month-end."}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                  {(isIt
                    ? [
                        "Dashboard centralizzata multi-cliente",
                        "Mandato scritto separato e revocabile per cliente",
                        "Setup assistito dei primi portali dal team TiTech",
                      ]
                    : [
                        "Central multi-client monitoring dashboard",
                        "Separate written mandate per client connection",
                        "Assisted setup for initial portals by TiTech",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:underline self-start cursor-pointer"
              >
                {isIt ? "Configura il tuo studio" : "Set up your firm"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 8. Comparison Table */}
        <section className="border-y border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif text-[32px] sm:text-[40px] font-normal leading-[1.1] text-[#111827]">
                {t.compare.title}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-xs">
              <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#FAFBFD] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    {t.compare.headers.map((h, i) => (
                      <th
                        key={h}
                        className={`px-6 py-4 ${
                          i === 3 ? "bg-[#EFF6FF] text-[#2563EB]" : ""
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F3F5]">
                  {t.compare.rows.map((row) => (
                    <tr key={row[0]}>
                      <td className="px-6 py-4 font-semibold text-[#111827]">
                        {row[0]}
                      </td>
                      <td className="px-6 py-4 text-[#6B7280]">{row[1]}</td>
                      <td className="px-6 py-4 text-[#6B7280]">{row[2]}</td>
                      <td className="px-6 py-4 font-semibold text-[#111827] bg-[#EFF6FF]/45">
                        <span className="inline-flex items-center gap-2">
                          <Check className="h-4 w-4 text-[#2563EB] shrink-0" />
                          {row[3]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. Delivery Destinations */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-[32px] sm:text-[40px] font-normal leading-[1.1] text-[#111827]">
              {isIt ? "Consegna dove lavori già ogni giorno." : "Deliver where your team already works."}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliveries.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F6FA] text-[#2563EB]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold text-[#111827]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-[#4B5563]">
                    {d.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Security, Mandate & Explicit Non-Goals */}
        <section id="sicurezza" className="border-y border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[32px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
                {isIt
                  ? "Pensato per dati contabili e regole europee."
                  : "Built for accounting data and European rules."}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
                {t.security.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {t.security.cards.map((card, i) => {
                const Icon = securityIcons[i];
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-6"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 text-[16px] font-bold text-[#111827]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563]">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Explicit regulatory non-goals */}
            <div className="mt-8 rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Ban className="mt-0.5 h-5 w-5 text-[#C4554D] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#111827]">
                    {isIt
                      ? "Perimetro chiaro: cosa Tiflow NON fa di proposito"
                      : "Clear boundary: what Tiflow intentionally does NOT do"}
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {isIt
                      ? "Nessun accesso a conti bancari (in UE richiede licenza PSD2), nessuna duplicazione delle fatture elettroniche già su SdI, nessuna elusione di 2FA e nessun dato inviato senza mascheramento PII."
                      : "No bank account access (requires EU PSD2 licence), no duplicate SdI e-invoice handling, no 2FA bypassing, and no unmasked data sent to AI models."}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-md bg-[#F4F6FA] px-3 py-1.5 font-mono text-xs font-medium text-[#374151]">
                EU Hosting · GDPR
              </span>
            </div>
          </div>
        </section>

        {/* 11. Pricing */}
        <section id="prezzi" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-[32px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
                {t.pricing.title}
              </h2>
              <p className="mt-2 text-[15px] text-[#4B5563]">
                {t.pricing.subtitle}
              </p>
            </div>

            <div className="inline-flex self-start rounded-lg bg-[#F4F6FA] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-md px-3.5 py-1.5 cursor-pointer transition ${
                  billing === "monthly"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {t.pricing.monthly}
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded-md px-3.5 py-1.5 cursor-pointer transition ${
                  billing === "annual"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {t.pricing.annual} (-20%)
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.pricing.plans.map((plan) => {
              const price =
                billing === "annual" ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    plan.highlight
                      ? "border-[#2563EB] bg-[#F8FAFF] ring-1 ring-[#2563EB] shadow-sm"
                      : "border-[#E5E7EB] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[19px] font-bold text-[#111827]">
                        {plan.name}
                      </h3>
                      {plan.highlight && (
                        <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {isIt ? "Più scelto" : "Popular"}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#4B5563]">
                      {plan.desc}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1 tabular-nums">
                      <span className="font-serif text-[44px] leading-none text-[#111827]">
                        €{price}
                      </span>
                      <span className="text-[14px] text-[#6B7280]">
                        {t.pricing.perMonth}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-[#E5E7EB] pt-6 text-[14px] text-[#374151]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className={`mt-8 w-full rounded-lg py-2.5 px-4 text-[14px] font-semibold transition cursor-pointer ${
                      plan.highlight
                        ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                        : "bg-[#111827] text-white hover:bg-[#1F2937]"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 12. About TiTech Digital (Novara) */}
        <section className="border-t border-[#E5E7EB] bg-[#FAFBFD] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-[32px] sm:text-[38px] font-normal leading-[1.12] text-[#111827]">
                {t.about.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4B5563]">
                {t.about.body}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.titechdigital.it"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1F2937] transition"
                >
                  {t.about.ctaSite}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+393509205365"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F4F6FA] transition"
                >
                  {t.about.ctaCall}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              {t.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start justify-between gap-4 border-b border-[#F1F3F5] pb-3.5 last:border-0 last:pb-0"
                >
                  <span className="text-xs font-semibold text-[#6B7280]">
                    {fact.label}
                  </span>
                  <span className="text-right text-sm font-medium text-[#111827]">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. FAQ */}
        <section id="faq" className="border-t border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="font-serif text-[32px] sm:text-[38px] font-normal text-[#111827]">
              {t.faq.title}
            </h2>

            <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-semibold text-[#111827]">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#2563EB]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#6B7280]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-[15px] leading-[1.6] text-[#4B5563]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 14. Dark Contact / CTA Band */}
        <section id="contatti" className="bg-[#111827] text-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[36px] sm:text-[48px] font-normal leading-[1.08]">
                {isIt ? "Proviamo Tiflow su " : "Let's test Tiflow on "}
                <span className="italic text-[#93C5FD]">
                  {isIt ? "due portali reali." : "two real portals."}
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-white/70">
                TiTech Digital · Corso Risorgimento, 8 · 28100 Novara (NO), Italia
                <br />
                info@titechdigital.it · +39 350 9205365
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="shrink-0 self-start md:self-auto rounded-lg bg-[#2563EB] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] cursor-pointer"
            >
              {isIt ? "Parliamone" : "Let's talk"}
            </button>
          </div>
        </section>
      </main>

      {/* 15. Full 4-column Footer */}
      <footer className="bg-[#0B1220] text-white/65 py-12 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <TiflowLogo className="h-6 w-6" />
                <span className="text-[16px] font-bold">Tiflow</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/55 max-w-xs">
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">{t.footer.product}</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#demo" className="hover:text-white">Demo v1 → v2</a></li>
                <li><a href="#funzionamento" className="hover:text-white">{isIt ? "Come funziona" : "How it works"}</a></li>
                <li><a href="#prezzi" className="hover:text-white">{isIt ? "Prezzi" : "Pricing"}</a></li>
                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">{t.footer.company}</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="https://www.titechdigital.it" target="_blank" rel="noreferrer" className="hover:text-white">titechdigital.it</a></li>
                <li><a href="mailto:info@titechdigital.it" className="hover:text-white">info@titechdigital.it</a></li>
                <li><a href="tel:+393509205365" className="hover:text-white">+39 350 9205365</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">{t.footer.legal}</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>{t.footer.links.privacy}</li>
                <li>{t.footer.links.mandate}</li>
                <li>{t.footer.links.security}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/45">
            <span>{t.footer.rights}</span>
            <span>© {new Date().getFullYear()} Tiflow</span>
          </div>
        </div>
      </footer>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        locale={locale}
      />
    </div>
  );
}
