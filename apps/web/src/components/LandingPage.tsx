"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  FileText,
  FolderSync,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  Users,
  Webhook,
} from "lucide-react";
import { useApp } from "@/lib/app-store";
import { copy } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { HeroSimulator } from "./HeroSimulator";
import { DemoModal } from "./DemoModal";

export function LandingPage() {
  const { state: { locale }, setLocale } = useApp();
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoOpen, setDemoOpen] = useState(false);

  const t = copy[locale];
  const isIt = locale === "it";

  return (
    <div className="min-h-screen bg-white text-[#191918] overflow-x-clip">
      {/* Notion-style clean white sticky nav */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#F1F0EE]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2">
              <TiflowLogo className="h-6 w-6" />
              <span className="text-[16px] font-bold tracking-[-0.02em] text-[#191918]">
                Tiflow
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#615D59]">
              <a href="#funzionamento" className="hover:text-[#191918] transition-colors">
                {t.nav.how}
              </a>
              <a href="#riparazione" className="hover:text-[#191918] transition-colors">
                {t.nav.repair}
              </a>
              <a href="#sicurezza" className="hover:text-[#191918] transition-colors">
                {t.nav.security}
              </a>
              <a href="#prezzi" className="hover:text-[#191918] transition-colors">
                {t.nav.pricing}
              </a>
              <a href="#titech" className="hover:text-[#191918] transition-colors">
                TiTech
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="inline-flex rounded-[6px] bg-[#F6F5F4] p-0.5 text-[11px] font-semibold"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLocale("it")}
                className={`rounded-[4px] px-2 py-1 cursor-pointer transition ${
                  locale === "it"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                IT
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-[4px] px-2 py-1 cursor-pointer transition ${
                  locale === "en"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="/login"
              className="inline-flex items-center rounded-[6px] px-2.5 sm:px-3 py-1.5 sm:py-2 text-[13px] font-semibold text-[#615D59] hover:text-[#191918] hover:bg-[#F6F5F4] transition whitespace-nowrap"
            >
              {t.nav.login}
            </a>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="hidden sm:block rounded-[6px] bg-[#0075DE] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#0061B8] cursor-pointer"
            >
              {t.nav.cta}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Notion-style Hero with animated ChatGPT/Codex-style retro computer SVG */}
        <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] sm:text-[52px] lg:text-[62px] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#191918]">
                {isIt
                  ? "I portali cambiano. I tuoi robot no."
                  : "Portals change. Your robots don't."}
              </h1>
              <p className="mt-5 max-w-xl text-[17px] sm:text-[19px] leading-[1.55] font-medium text-[#615D59]">
                {isIt
                  ? "Tiflow scarica note di credito, premi e report dai portali GDO senza API. Se cambia il portale, Tiflow aggiorna la procedura e la verifica prima di consegnare i documenti."
                  : "Tiflow collects credit notes, rebates, and reports from API-free retail portals. When a portal changes, Tiflow updates and tests the workflow before delivering your files."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#0075DE] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#0061B8] cursor-pointer"
                >
                  {t.hero.primaryCta}
                </button>
                <a
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#EBF5FE] px-5 py-2.5 text-[15px] font-semibold text-[#0075DE] transition hover:bg-[#DCEBFA]"
                >
                  {isIt ? "Prova la demo" : "Try the demo"}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HeroIllustration />
            </div>
          </div>

          {/* Interactive product showcase directly beneath */}
          <div className="mt-10 sm:mt-14">
            <HeroSimulator locale={locale} />
          </div>

          <p className="mt-6 text-center text-[13px] text-[#918C86]">
            {isIt
              ? "Progettato da TiTech Digital (Novara) per fornitori GDO e studi commercialisti. Hosting UE · Sessioni AES-256 · Esclusi banche e SdI."
              : "Built by TiTech Digital (Novara, Italy) for retail suppliers and accounting firms. EU hosting · AES-256 sessions · No banks or SdI."}
          </p>
        </section>

        {/* Soft warm Notion Bento: Delivery & Automation with docs-flow.jpg */}
        <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
          <div className="rounded-2xl bg-[#F6F5F4] p-7 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191918]">
                  {isIt
                    ? "Documenti pronti ogni mattina, senza scaricarli a mano."
                    : "Documents ready every morning, without manual downloads."}
                </h2>

                <div className="space-y-5 pt-2">
                  {t.how.steps.map((step, i) => (
                    <div key={step.num} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[12px] font-bold text-[#191918] shadow-xs">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#191918]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-[1.55] text-[#615D59]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="lg:col-span-6 bg-white rounded-lg border border-[#EAE9E6] overflow-hidden">
                <figcaption className="flex justify-between gap-2 bg-[#EBF5FE] p-5 text-sm font-semibold text-[#0059A9]">
                  <span>{isIt ? "Consegna di esempio" : "Sample delivery"}</span>
                  <time>07:02</time>
                </figcaption>
                <ul className="divide-y divide-[#EAE9E6] px-5">
                  {["NC-2025-0418.pdf", "NC-2025-0419.pdf", "NC-2025-0420.pdf"].map(file => (
                    <li key={file} className="flex items-center gap-3 py-4 font-mono text-sm">
                      <FileText className="size-5 text-[#615D59]" />{file}
                      <Check className="ml-auto size-4 text-emerald-700" />
                    </li>
                  ))}
                </ul>
                <p className="border-t border-[#EAE9E6] p-5 text-sm text-[#615D59]">
                  {isIt ? "Amministrazione / Note di credito / Dicembre" : "Accounting / Credit notes / December"}
                </p>
              </figure>
            </div>
          </div>
        </section>

        {/* Self-Repair Transparency */}
        <section id="riparazione" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191918]">
                {isIt
                  ? "Cronologia delle riparazioni"
                  : "Repair history"}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#615D59]">
                {isIt
                  ? "Ogni modifica crea una nuova versione del robot. Se la confidenza è alta (≥ 0,80) e il test in sandbox passa, continua e ti avvisa. Se non è sicura, mette in pausa e aspetta te."
                  : "Every fix creates a new robot version. If confidence is high (≥ 0.80) and the sandbox test passes, it continues and notifies you. Otherwise it pauses safely."}
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-[#615D59]">
                {t.strip.items.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-[#F6F5F4] px-2.5 py-1 text-[#191918]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg bg-[#F6F5F4] p-5 sm:p-8 notion-frame">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E4E0]">
                  <span className="text-[14px] font-bold text-[#191918]">
                    SuperMercati Demo · v1 → v2
                  </span>
                  <span className="rounded-md bg-[#E6F4F1] px-2 py-0.5 text-[11px] font-semibold text-[#0F7B6C]">
                    {isIt ? "Applicata · conf. 0,94" : "Applied · conf. 0.94"}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-[#191918]">
                  {isIt
                    ? "Il portale ha rinominato «Note di credito» in «Documenti contabili» e spostato il download nel menu di riga. Nuovo percorso verificato su 3 documenti in sandbox."
                    : "The portal renamed “Note di credito” to “Documenti contabili” and moved download into the row menu. New path verified on 3 docs in sandbox."}
                </p>

                <div className="mt-5 rounded-lg bg-white p-4 font-mono text-[12px] space-y-1.5 border border-[#EAE9E6] overflow-x-auto">
                  <div className="text-[#C4554D]">
                    - nav a:has-text(&quot;Note di credito&quot;)
                  </div>
                  <div className="text-[#0F7B6C]">
                    + nav a[data-nav=&quot;doc-contabili&quot;]
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table — Notion clean style */}
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#191918]">
            {t.compare.title}
          </h2>

          <div className="mt-6 divide-y divide-[#EAE9E6] lg:hidden">
            {t.compare.rows.map(([label, ...values]) => (
              <div key={label} className="py-4">
                <h3 className="mb-3 font-semibold">{label}</h3>
                <dl className="space-y-2 text-sm">
                  {values.map((value, i) => (
                    <div key={t.compare.headers[i + 1]} className={`grid grid-cols-[2fr_3fr] gap-3 ${i === 2 ? "font-semibold text-[#0061B8]" : "text-[#615D59]"}`}>
                      <dt>{t.compare.headers[i + 1]}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-7 hidden lg:block rounded-lg border border-[#EAE9E6]">
            <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-xl bg-white text-left text-sm">
              <thead>
                <tr className="border-b border-[#EAE9E6] text-xs font-semibold text-[#615D59]">
                  {t.compare.headers.map((h, i) => (
                    <th
                      key={h}
                      className={`px-5 py-3.5 ${
                        i === 3 ? "bg-[#EBF5FE]/70 text-[#0075DE]" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F0EE]">
                {t.compare.rows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-5 py-3.5 font-semibold text-[#191918]">
                      {row[0]}
                    </td>
                    <td className="px-5 py-3.5 text-[#615D59]">{row[1]}</td>
                    <td className="px-5 py-3.5 text-[#615D59]">{row[2]}</td>
                    <td className="px-5 py-3.5 font-semibold text-[#191918] bg-[#EBF5FE]/35">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 text-[#0075DE] shrink-0" />
                        {row[3]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Built for Two Buyers */}
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="border-t-2 border-[#191918] pt-6 flex flex-col justify-between">
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#191918] shadow-xs">
                  <Building2 className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.02em] text-[#191918]">
                  {isIt ? "PMI e produttori agroalimentari" : "SMEs & food producers"}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Basta accedere ogni settimana a portali diversi per note di credito, premi fine anno, addebiti promozionali e report sell-out."
                    : "Stop signing into multiple supplier portals every week for credit notes, rebates, deductions, and sell-out reports."}
                </p>
                <ul className="mt-5 space-y-2 text-[14px] text-[#191918]">
                  {(isIt
                    ? [
                        "Esecuzioni automatiche alle 07:00 o settimanali",
                        "Consegna ordinata in cartella condivisa o email",
                        "Allarme immediato se mancano documenti attesi",
                      ]
                    : [
                        "Daily at 07:00 or weekly automated schedules",
                        "Organized delivery to folder or email",
                        "Instant alert if expected documents are missing",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0075DE]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t-2 border-[#191918] pt-6 flex flex-col justify-between">
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#191918] shadow-xs">
                  <Users className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.02em] text-[#191918]">
                  {isIt ? "Studi commercialisti" : "Accounting firms"}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Un'unica dashboard multi-cliente con mandati scritti separati, webhook verso il gestionale e zero solleciti manuali a fine mese."
                    : "One multi-client dashboard with separate written mandates, webhooks into your software, and zero manual chasing at month-end."}
                </p>
                <ul className="mt-5 space-y-2 text-[14px] text-[#191918]">
                  {(isIt
                    ? [
                        "Dashboard centralizzata per più aziende",
                        "Mandato scritto separato e revocabile per cliente",
                        "Setup assistito dei primi portali con TiTech",
                      ]
                    : [
                        "Centralized dashboard across client accounts",
                        "Separate written mandate per client connection",
                        "Assisted onboarding for initial portals with TiTech",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0075DE]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery Destinations */}
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#191918]">
            {isIt ? "Destinazioni di consegna" : "Delivery options"}
          </h2>

          <div className="mt-7 grid gap-x-10 md:grid-cols-2">
            {(isIt
              ? [
                  { icon: FolderSync, title: "Cartella / S3", desc: "PDF, CSV ed Excel archiviati per insegna e data su storage S3 in UE." },
                  { icon: Mail, title: "Email automatica", desc: "Riepilogo e allegati inviati al team o allo studio dopo ogni run." },
                  { icon: Webhook, title: "Webhook contabile", desc: "Payload JSON pronto per alimentare gestionali ed ERP." },
                  { icon: ShieldCheck, title: "Audit log completo", desc: "Ogni step, allarme, screenshot e riparazione tracciati nel tempo." },
                ]
              : [
                  { icon: FolderSync, title: "Folder / S3", desc: "PDFs, CSVs, and Excel archived by retailer and date on EU S3." },
                  { icon: Mail, title: "Email summary", desc: "Summary and files sent to your team or accountant after every run." },
                  { icon: Webhook, title: "Accounting webhook", desc: "JSON payloads ready to feed accounting software and ERPs." },
                  { icon: ShieldCheck, title: "Full audit log", desc: "Every step, alarm, screenshot, and repair logged with timestamps." },
                ]
            ).map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-[#EAE9E6] py-5"
                >
                  <div className="row-span-2 pt-1 text-[#0061B8]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#191918]">
                    {d.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#615D59]">
                    {d.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Security & Trust */}
        <section id="sicurezza" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
          <h2 className="text-[32px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-[#191918]">
            {isIt ? "Sicurezza e gestione degli accessi" : "Security and access controls"}
          </h2>

          <div className="mt-8 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
            {t.security.cards.map((card) => (
              <div key={card.title} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr] md:gap-10">
                <h3 className="text-[16px] font-bold text-[#191918]">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#615D59]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#615D59]">
            <span>
              <strong className="text-[#191918]">
                {isIt ? "Cosa Tiflow NON fa: " : "What Tiflow does NOT do: "}
              </strong>
              {isIt
                ? "nessuna integrazione bancaria (PSD2), nessuna gestione fatture SdI, nessuna elusione 2FA."
                : "no bank integrations (PSD2), no SdI e-invoice duplication, no 2FA bypassing."}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-[#191918]">
              EU Hosting · GDPR
            </span>
          </div>
        </section>

        {/* Pricing */}
        <section id="prezzi" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191918]">
                {t.pricing.title}
              </h2>
              <p className="mt-2 text-[16px] text-[#615D59]">
                {t.pricing.subtitle}
              </p>
            </div>

            <div className="inline-flex self-start rounded-[6px] bg-[#F6F5F4] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-[4px] px-3.5 py-1.5 cursor-pointer transition ${
                  billing === "monthly"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                {t.pricing.monthly}
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded-[4px] px-3.5 py-1.5 cursor-pointer transition ${
                  billing === "annual"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                {t.pricing.annual} (-20%)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.pricing.plans.map((plan) => {
              const price =
                billing === "annual" ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-xl p-6 sm:p-7 ${
                    plan.highlight
                      ? "bg-[#F6F5F4] ring-2 ring-[#0075DE]"
                      : "bg-white border border-[#EAE9E6]"
                  }`}
                >
                  <div>
                    <h3 className="text-[19px] font-bold text-[#191918]">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#615D59]">
                      {plan.desc}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1 tabular-nums">
                      <span className="text-[38px] font-extrabold tracking-[-0.03em] text-[#191918]">
                        €{price}
                      </span>
                      <span className="text-[14px] text-[#615D59]">
                        {t.pricing.perMonth}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-[14px] text-[#191918]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0075DE]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className={`mt-8 w-full rounded-[6px] py-2.5 px-4 text-[14px] font-semibold transition cursor-pointer ${
                      plan.highlight
                        ? "bg-[#0075DE] text-white hover:bg-[#0061B8]"
                        : "bg-[#F6F5F4] text-[#191918] hover:bg-[#EAE9E6]"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* TiTech Digital (Novara) */}
        <section id="titech" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="rounded-2xl bg-[#F6F5F4] p-7 sm:p-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <h2 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#191918]">
                TiTech Digital, Novara
              </h2>
              <p className="mt-2 text-[14px] text-[#615D59]">
                Corso Risorgimento, 8 · 28100 Novara (NO)
              </p>
            </div>
            <div className="md:col-span-7 space-y-4 text-[15px] leading-[1.6] text-[#615D59]">
              <p>{t.about.body}</p>
              <div className="flex flex-wrap items-center gap-5 text-[14px] font-semibold text-[#191918]">
                <a
                  href="https://www.titechdigital.it"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0075DE] hover:underline"
                >
                  titechdigital.it
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href="mailto:info@titechdigital.it" className="hover:underline">
                  info@titechdigital.it
                </a>
                <a href="tel:+393509205365" className="hover:underline">
                  +39 350 9205365
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-16">
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#191918]">
            {t.faq.title}
          </h2>

          <div className="mt-8 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-semibold text-[#191918]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#0075DE]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#918C86]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[15px] leading-[1.6] text-[#615D59]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final Notion CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="border-t border-[#EAE9E6] pt-14 text-center">
            <h2 className="mx-auto max-w-2xl text-[30px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.03em]">
              {isIt ? "Provalo su due portali reali." : "Try it on two real portals."}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.6] text-[#615D59]">
              {t.finalCta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="rounded-[6px] bg-[#0075DE] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0061B8] transition cursor-pointer"
              >
                {t.finalCta.primary}
              </button>
              <a
                href="mailto:info@titechdigital.it"
                className="rounded-[6px] px-5 py-2.5 text-[14px] font-semibold text-[#0061B8] hover:underline transition"
              >
                info@titechdigital.it
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Complete Notion-style 4-column Footer */}
      <footer className="border-t border-[#EAE9E6] bg-white py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <TiflowLogo className="h-5 w-5" />
                <span className="text-[15px] font-bold text-[#191918]">Tiflow</span>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[#615D59] max-w-xs">
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#191918]">{t.footer.product}</h4>
              <ul className="mt-3 space-y-2 text-[13px] text-[#615D59]">
                <li><a href="#simulazione" className="hover:text-[#191918]">Demo v1 → v2</a></li>
                <li><a href="#funzionamento" className="hover:text-[#191918]">{t.nav.how}</a></li>
                <li><a href="#sicurezza" className="hover:text-[#191918]">{t.nav.security}</a></li>
                <li><a href="#prezzi" className="hover:text-[#191918]">{t.nav.pricing}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#191918]">{t.footer.company}</h4>
              <ul className="mt-3 space-y-2 text-[13px] text-[#615D59]">
                <li><a href="https://www.titechdigital.it" target="_blank" rel="noreferrer" className="hover:text-[#191918]">titechdigital.it</a></li>
                <li><a href="mailto:info@titechdigital.it" className="hover:text-[#191918]">info@titechdigital.it</a></li>
                <li><a href="tel:+393509205365" className="hover:text-[#191918]">+39 350 9205365</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#191918]">{t.footer.legal}</h4>
              <ul className="mt-3 space-y-2 text-[13px] text-[#615D59]">
                <li>{t.footer.links.privacy}</li>
                <li>{t.footer.links.mandate}</li>
                <li>{t.footer.links.security}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#EAE9E6] pt-6 text-[12px] text-[#918C86]">
            <span>{t.footer.rights}</span>
            <span>© {new Date().getFullYear()} Tiflow</span>
          </div>
        </div>
      </footer>

      {demoOpen && <DemoModal onClose={() => setDemoOpen(false)} locale={locale} />}
    </div>
  );
}
