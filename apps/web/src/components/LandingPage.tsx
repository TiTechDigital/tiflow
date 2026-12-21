"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/lib/app-store";
import { copy } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { HeroSimulator } from "./HeroSimulator";
import { FactStrip, PathDivider, ProductShowcase } from "./LandingParts";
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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#F1F0EE]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2">
              <TiflowLogo className="h-6 w-6" />
              <span className="text-base font-bold tracking-[-0.02em] text-[#191918]">
                Tiflow
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-6 text-ui font-medium text-[#615D59]">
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
              className="inline-flex rounded-[6px] bg-[#F6F5F4] p-0.5 text-caption font-semibold"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                aria-pressed={locale === "it"}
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
                aria-pressed={locale === "en"}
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
              className="inline-flex items-center rounded-[6px] px-2.5 sm:px-3 py-1.5 sm:py-2 text-sm font-semibold text-[#615D59] hover:text-[#191918] hover:bg-[#F6F5F4] transition whitespace-nowrap"
            >
              {t.nav.login}
            </a>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="hidden sm:block rounded-[6px] bg-[#0066C4] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#0061B8] cursor-pointer"
            >
              {t.nav.cta}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(2.125rem,5vw,4rem)] font-[650] leading-[1.03] tracking-[-0.025em] text-[#191918]">
                {isIt
                  ? "I portali cambiano. I tuoi robot no."
                  : "Portals change. Your robots don't."}
              </h1>
              <p className="mt-5 max-w-lg text-lg sm:text-xl leading-[1.5] text-[#615D59]">
                {isIt
                  ? "Tiflow scarica note di credito, premi e report dai portali GDO, anche senza API. Se il portale cambia, verifica la nuova procedura prima della consegna."
                  : "Tiflow downloads credit notes, rebates and reports from retail portals, even without an API. When a portal changes, Tiflow tests the new steps before delivery."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#0066C4] px-5 py-2.5 text-base font-semibold text-white transition hover:bg-[#0061B8] cursor-pointer"
                >
                  {t.hero.primaryCta}
                </button>
                <a
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#EBF5FE] px-5 py-2.5 text-base font-semibold text-[#0066C4] transition hover:bg-[#DCEBFA]"
                >
                  {isIt ? "Prova la demo" : "Try the demo"}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HeroIllustration isIt={isIt} />
            </div>
          </div>

          {/* Interactive product showcase directly beneath */}
          <div className="mt-10 sm:mt-14">
            <p className="mb-3 text-sm font-semibold text-[#0061B8]">
              {isIt
                ? "Provalo qui: cambia versione del portale e premi «Avvia robot»."
                : "Try it here: switch the portal version and press “Run robot”."}
            </p>
            <HeroSimulator locale={locale} />
          </div>

        </section>

        <FactStrip isIt={isIt} />
        <ProductShowcase isIt={isIt} />

        <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
          <div className="rounded-2xl bg-[#F6F5F4] p-7 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
                  {isIt
                    ? "Documenti pronti ogni mattina, senza scaricarli a mano."
                    : "Documents ready every morning, without manual downloads."}
                </h2>

                <div className="space-y-5 pt-2">
                  {t.how.steps.map((step, i) => (
                    <div key={step.num} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-caption font-bold text-[#191918] shadow-xs">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#191918]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-ui leading-[1.55] text-[#615D59]">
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

        <PathDivider />

        {/* Self-Repair Transparency */}
        <section id="riparazione" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
                {isIt
                  ? "Cronologia delle riparazioni"
                  : "Repair history"}
              </h2>
              <p className="mt-4 text-base leading-[1.6] text-[#615D59]">
                {isIt
                  ? "Per ogni modifica puoi vedere cosa è cambiato e quali controlli sono stati eseguiti. Se la verifica fallisce, il robot si ferma e ti chiede di intervenire."
                  : "Review what changed and which checks ran for each version. If a check fails, the robot pauses and asks you to review the change."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg bg-[#F6F5F4] p-5 sm:p-8 notion-frame">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E4E0]">
                  <span className="text-ui font-bold text-[#191918]">
                    SuperMercati Demo · v1 → v2
                  </span>
                  <span className="rounded-md bg-[#E6F4F1] px-2 py-0.5 text-caption font-semibold text-[#086759]">
                    {isIt ? "Verificata" : "Verified"}
                  </span>
                </div>

                <p className="mt-4 text-base leading-[1.6] text-[#191918]">
                  {isIt
                    ? "Il portale ha cambiato il nome della sezione. Ora il pulsante per scaricare i PDF si trova nel menu di ogni riga."
                    : "The portal renamed the section and moved the PDF download into the menu on each row."}
                </p>

                <div className="mt-5 rounded-md border border-[#E1DFDC] bg-white p-3.5 font-mono text-[12px] leading-[1.8]">
                  <div className="break-all text-[#B3261E]">- nav a:has-text(&apos;Note di credito&apos;)</div>
                  <div className="break-all text-[#0F6B3E]">+ nav a[data-nav=&apos;doc-contabili&apos;]</div>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between text-caption text-[#615D59] tabular-nums">
                    <span>{isIt ? "Affidabilità stimata · soglia 0,80" : "Estimated confidence · threshold 0.80"}</span>
                    <span className="font-mono font-bold text-[#191918]">{isIt ? "0,94" : "0.94"}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E1DFDC]">
                    <div className="h-full w-[94%] rounded-full bg-[#0F7B6C]" />
                  </div>
                  <p className="mt-3 text-caption text-[#615D59]">
                    {isIt ? "Prova in ambiente separato: 3 documenti su 3 scaricati e verificati." : "Tested in a separate environment: 3 of 3 documents downloaded and verified."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-[#EBF5FE]/70">
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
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
                        i === 3 ? "bg-[#EBF5FE]/70 text-[#0066C4]" : ""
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
                        <Check className="h-4 w-4 text-[#0066C4] shrink-0" />
                        {row[3]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </div>

        {/* Built for Two Buyers */}
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="border-t-2 border-[#191918] pt-6 flex flex-col justify-between">
              <div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#191918]">
                  {isIt ? "PMI e produttori agroalimentari" : "SMEs & food producers"}
                </h3>
                <p className="mt-2.5 text-ui leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Raccogli in una sola cartella le note di credito, i premi e gli addebiti di ogni insegna."
                    : "Stop signing into multiple supplier portals every week for credit notes, rebates, deductions, and sell-out reports."}
                </p>
                <div className="mt-5 divide-y divide-[#EAE9E6] rounded-lg border border-[#EAE9E6] bg-white text-caption">
                  {(isIt
                    ? [["Note di credito Esselunga", "Operativo", "07:01", false], ["Premi fine anno Coop", "Operativo", "08:00", false], ["Addebiti & penali Conad", "Attenzione", "07:00", true]]
                    : [["Esselunga credit notes", "Active", "07:01", false], ["Coop year-end rebates", "Active", "08:00", false], ["Conad deductions & penalties", "Attention", "07:00", true]]
                  ).map(([name, status, time, warn]) => (
                    <div key={String(name)} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <span className="min-w-0 truncate font-semibold text-[#191918]">{name}</span>
                      <span className="flex shrink-0 items-center gap-3 text-[#615D59]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${warn ? "bg-[#C4554D]" : "bg-[#0F7B6C]"}`} />
                          {status}
                        </span>
                        <span className="tabular-nums">{time}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-ui leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Esecuzioni alle 07:00 o settimanali, consegna in cartella o email, allarme se mancano documenti attesi."
                    : "Runs at 07:00 or weekly, delivered to a folder or email, with an alert when expected documents are missing."}
                </p>
              </div>
            </div>

            <div className="border-t-2 border-[#191918] pt-6 flex flex-col justify-between">
              <div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#191918]">
                  {isIt ? "Studi commercialisti" : "Accounting firms"}
                </h3>
                <p className="mt-2.5 text-ui leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Filtra i robot per cliente e controlla quali documenti sono già arrivati in studio."
                    : "Filter robots by client and see which documents have reached your firm."}
                </p>
                <div className="mt-5 divide-y divide-[#EAE9E6] rounded-lg border border-[#EAE9E6] bg-white text-caption">
                  {(isIt
                    ? [["Salumificio Valsesia", "Note di credito Esselunga", "22 PDF"], ["Riso del Vercellese", "Premi & bonus Coop", "9 PDF"], ["Pastificio Novarese", "Addebiti Conad", "7 PDF"]]
                    : [["Salumificio Valsesia", "Esselunga credit notes", "22 PDFs"], ["Riso del Vercellese", "Coop rebates & bonuses", "9 PDFs"], ["Pastificio Novarese", "Conad deductions", "7 PDFs"]]
                  ).map(([client, robot, n]) => (
                    <div key={client} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-[#191918]">{client}</span>
                        <span className="block truncate text-[#615D59]">{robot}</span>
                      </span>
                      <span className="shrink-0 tabular-nums text-[#191918]">{n} {isIt ? "consegnati" : "delivered"}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-ui leading-[1.6] text-[#615D59]">
                  {isIt
                    ? "Mandato scritto separato e revocabile per ogni cliente. Configurazione dei primi portali assistita da TiTech."
                    : "A separate, revocable written mandate per client. First portals set up with TiTech."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery Destinations */}
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
            {isIt ? "Destinazioni di consegna" : "Delivery options"}
          </h2>

          <div className="mt-7 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {[
              {
                title: isIt ? "Cartella / S3" : "Folder / S3",
                desc: isIt ? "PDF, CSV ed Excel archiviati per insegna e data su storage S3 in UE." : "PDFs, CSVs and Excel archived by retailer and date on EU S3.",
                body: (
                  <pre className="overflow-x-auto font-mono text-[11.5px] leading-[1.7] text-[#191918]">{`caseificio-piemonte/
  esselunga/
    2026-12/
      NC-2025-0418.pdf
      NC-2025-0419.pdf
      NC-2025-0420.pdf`}</pre>
                ),
              },
              {
                title: isIt ? "Email automatica" : "Email summary",
                desc: isIt ? "Riepilogo e allegati inviati al team o allo studio dopo ogni esecuzione." : "Summary and files sent to your team or accountant after every run.",
                body: (
                  <div className="text-[12.5px] leading-[1.6] text-[#191918]">
                    <p className="font-semibold">
                      {isIt ? "3 documenti consegnati · Note di credito Esselunga" : "3 documents delivered · Esselunga credit notes"}
                    </p>
                    <p className="text-[#615D59]">{isIt ? "Verificati 3 su 3 alle 07:01" : "3 of 3 verified at 07:01"}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {["NC-2025-0418.pdf", "NC-2025-0419.pdf", "NC-2025-0420.pdf"].map((f) => (
                        <span key={f} className="rounded border border-[#E1DFDC] bg-white px-1.5 py-0.5 font-mono text-[10.5px]">{f}</span>
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                title: isIt ? "Webhook contabile" : "Accounting webhook",
                desc: isIt ? "Invia i dati in formato JSON al gestionale." : "JSON payloads ready to feed accounting software and ERPs.",
                body: (
                  <pre className="overflow-x-auto font-mono text-[11.5px] leading-[1.7] text-[#191918]">{`{
  "robot": "note-di-credito-esselunga",
  "documents": 3,
  "verified": true,
  "total": "4.445,50"
}`}</pre>
                ),
              },
            ].map((d) => (
              <div key={d.title} className="border-t border-[#EAE9E6] pt-5">
                <h3 className="text-base font-bold text-[#191918]">{d.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.55] text-[#615D59]">{d.desc}</p>
                <div className="mt-4 rounded-md bg-[#F6F5F4] p-3.5">{d.body}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Trust */}
        <PathDivider />
        <div className="my-8 bg-[#191918]">
        <section id="sicurezza" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-white">
            {isIt ? "Sicurezza e gestione degli accessi" : "Security and access controls"}
          </h2>

          <div className="mt-8 divide-y divide-[#3A3936] border-y border-[#3A3936]">
            {t.security.cards.map((card) => (
              <div key={card.title} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr] md:gap-10">
                <h3 className="text-base font-bold text-white">
                  {card.title}
                </h3>
                <p className="text-base leading-[1.6] text-[#C9C6C1]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#C9C6C1]">
            <span>
              <strong className="text-white">
                {isIt ? "Limiti del servizio · " : "Service limits · "}
              </strong>
              {isIt
                ? "nessuna integrazione bancaria (PSD2), nessuna gestione fatture SdI, nessuna elusione 2FA."
                : "no bank integrations (PSD2), no SdI e-invoice duplication, no 2FA bypassing."}
            </span>
            <span className="shrink-0 font-mono text-caption text-white">
              {isIt ? "Hosting in UE" : "EU hosting"}
            </span>
          </div>
        </section>
        </div>

        {/* Pricing */}
        <section id="prezzi" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
                {t.pricing.title}
              </h2>
              <p className="mt-2 text-base text-[#615D59]">
                {t.pricing.subtitle}
              </p>
            </div>

            <div className="inline-flex self-start rounded-[6px] bg-[#F6F5F4] p-1 text-xs font-semibold">
              <button
                type="button"
                aria-pressed={billing === "monthly"}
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
                aria-pressed={billing === "annual"}
                onClick={() => setBilling("annual")}
                className={`rounded-[4px] px-3.5 py-1.5 cursor-pointer transition ${
                  billing === "annual"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                {t.pricing.annual}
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
                      ? "bg-[#F6F5F4] ring-2 ring-[#0066C4]"
                      : "bg-white border border-[#EAE9E6]"
                  }`}
                >
                  <div>
                    <h3 className="text-[19px] font-bold text-[#191918]">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-ui text-[#615D59]">
                      {plan.desc}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1 tabular-nums">
                      <span className="text-[38px] font-bold tracking-[-0.02em] text-[#191918]">
                        {price.toLocaleString(isIt ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}
                      </span>
                      <span className="text-ui text-[#615D59]">
                        {t.pricing.perMonth}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#615D59] tabular-nums">
                      {billing === "annual"
                        ? (price * 12).toLocaleString(isIt ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }) + (isIt ? " all’anno" : " per year")
                        : isIt ? "Fatturazione mensile" : "Billed monthly"}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-ui text-[#191918]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0066C4]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className={`mt-8 w-full rounded-[6px] py-2.5 px-4 text-ui font-semibold transition cursor-pointer ${
                      plan.highlight
                        ? "bg-[#0066C4] text-white hover:bg-[#0061B8]"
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
              <p className="mt-2 text-ui text-[#615D59]">
                Corso Risorgimento, 8 · 28100 Novara (NO)
              </p>
            </div>
            <div className="md:col-span-7 space-y-4 text-base leading-[1.6] text-[#615D59]">
              <p>{t.about.body}</p>
              <div className="flex flex-wrap items-center gap-5 text-ui font-semibold text-[#191918]">
                <a
                  href="https://www.titechdigital.it"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0066C4] hover:underline"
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
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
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
                    <span className="text-base font-semibold text-[#191918]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#0066C4]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[var(--ink-subtle)]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-base leading-[1.6] text-[#615D59]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="border-t border-[#EAE9E6] pt-14 text-center">
            <h2 className="mx-auto max-w-2xl text-[30px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.02em]">
              {isIt ? "Provalo su due portali reali." : "Try it on two real portals."}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.6] text-[#615D59]">
              {t.finalCta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="rounded-[6px] bg-[#0066C4] px-5 py-2.5 text-ui font-semibold text-white hover:bg-[#0061B8] transition cursor-pointer"
              >
                {t.finalCta.primary}
              </button>
              <a
                href="mailto:info@titechdigital.it"
                className="rounded-[6px] px-5 py-2.5 text-ui font-semibold text-[#0061B8] hover:underline transition"
              >
                info@titechdigital.it
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#EAE9E6] bg-white py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <TiflowLogo className="h-5 w-5" />
                <span className="text-base font-bold text-[#191918]">Tiflow</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#615D59] max-w-xs">
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#191918]">{t.footer.product}</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#615D59]">
                <li><a href="#simulazione" className="hover:text-[#191918]">Demo v1 → v2</a></li>
                <li><a href="#funzionamento" className="hover:text-[#191918]">{t.nav.how}</a></li>
                <li><a href="#sicurezza" className="hover:text-[#191918]">{t.nav.security}</a></li>
                <li><a href="#prezzi" className="hover:text-[#191918]">{t.nav.pricing}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#191918]">{t.footer.company}</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#615D59]">
                <li><a href="https://www.titechdigital.it" target="_blank" rel="noreferrer" className="hover:text-[#191918]">titechdigital.it</a></li>
                <li><a href="mailto:info@titechdigital.it" className="hover:text-[#191918]">info@titechdigital.it</a></li>
                <li><a href="tel:+393509205365" className="hover:text-[#191918]">+39 350 9205365</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#191918]">{t.footer.legal}</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#615D59]">
                <li>{t.footer.links.privacy}</li>
                <li>{t.footer.links.mandate}</li>
                <li>{t.footer.links.security}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#EAE9E6] pt-6 text-caption text-[var(--ink-subtle)]">
            <span>{t.footer.rights}</span>
            <span>© {new Date().getFullYear()} Tiflow</span>
          </div>
        </div>
      </footer>

      {demoOpen && <DemoModal onClose={() => setDemoOpen(false)} locale={locale} />}
    </div>
  );
}
