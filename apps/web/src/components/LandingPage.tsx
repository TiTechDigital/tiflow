"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { copy, Locale } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { HeroSimulator } from "./HeroSimulator";
import { DemoModal } from "./DemoModal";

export function LandingPage() {
  const [locale, setLocale] = useState<Locale>("it");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoOpen, setDemoOpen] = useState(false);

  const t = copy[locale];
  const isIt = locale === "it";

  return (
    <div className="min-h-screen bg-white text-[#191918]">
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

            <nav className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[#615D59]">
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

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="rounded-[6px] bg-[#0075DE] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#0061B8] cursor-pointer"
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
              <h1 className="text-[42px] sm:text-[56px] lg:text-[62px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#191918]">
                {isIt
                  ? "I portali cambiano. I tuoi robot no."
                  : "Portals change. Your robots don't."}
              </h1>
              <p className="mt-5 max-w-xl text-[17px] sm:text-[19px] leading-[1.55] font-medium text-[#615D59]">
                {isIt
                  ? "Tiflow scarica note di credito, premi e report dai portali GDO senza API. Se un sito cambia layout, si ripara da solo e testa tutto prima di consegnare."
                  : "Tiflow collects credit notes, rebates, and reports from API-free retail portals. When a site changes layout, it repairs itself and tests before delivering."}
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
                  href="#simulazione"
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

              <div className="lg:col-span-6 flex justify-center">
                <img
                  src="/illustrations/docs-flow.jpg"
                  alt={
                    isIt
                      ? "Braccio meccanico che consegna note di credito in una vaschetta"
                      : "Minimal mechanical arm delivering accounting folders into a tray"
                  }
                  className="w-full max-w-[380px] h-auto mix-blend-multiply select-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Self-Repair Transparency */}
        <section id="riparazione" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191918]">
                {isIt
                  ? "Quando si ripara, ti lascia una nota chiara."
                  : "Every time it repairs, it leaves a clear note."}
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
              <div className="rounded-xl bg-[#F6F5F4] p-6 sm:p-8 notion-frame">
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

        {/* Security & Trust */}
        <section id="sicurezza" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
          <h2 className="text-[32px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-[#191918]">
            {isIt ? "Pensato per i dati aziendali veri." : "Built for real business data."}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {t.security.cards.map((card) => (
              <div key={card.title} className="rounded-xl bg-[#F6F5F4] p-6">
                <h3 className="text-[16px] font-bold text-[#191918]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#615D59]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="prezzi" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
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
        <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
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
          <div className="rounded-2xl bg-[#191918] px-6 py-14 sm:px-12 sm:py-16 text-center text-white">
            <h2 className="mx-auto max-w-2xl text-[30px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.03em]">
              {isIt ? "Provalo su due portali reali." : "Try it on two real portals."}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.6] text-white/70">
              {t.finalCta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="rounded-[6px] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#191918] hover:bg-[#F6F5F4] transition cursor-pointer"
              >
                {t.finalCta.primary}
              </button>
              <a
                href="mailto:info@titechdigital.it"
                className="rounded-[6px] border border-white/25 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-white/10 transition"
              >
                info@titechdigital.it
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#EAE9E6] bg-white py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#615D59]">
          <div className="flex items-center gap-2">
            <TiflowLogo className="h-5 w-5" />
            <span className="font-semibold text-[#191918]">Tiflow</span>
            <span>· TiTech Digital, Novara</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="mailto:info@titechdigital.it" className="hover:text-[#191918]">
              info@titechdigital.it
            </a>
            <span>© {new Date().getFullYear()}</span>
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
