"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { copy, Locale } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { BreakPortalRace } from "./BreakPortalRace";
import { DemoModal } from "./DemoModal";

export function LandingPage() {
  const [locale, setLocale] = useState<Locale>("it");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoOpen, setDemoOpen] = useState(false);

  const t = copy[locale];
  const isIt = locale === "it";

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* Ultra-clean 3-link navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#F1F3F5]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <TiflowLogo className="h-7 w-7" />
            <span className="text-[19px] font-bold tracking-[-0.025em] text-[#111827]">
              Tiflow
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#4B5563]">
            <a href="#demo" className="hover:text-[#111827] transition-colors">
              Demo
            </a>
            <a href="#funzionamento" className="hover:text-[#111827] transition-colors">
              {isIt ? "Come funziona" : "How it works"}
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
        {/* Spacious pure-white Hero matching Codex's crisp serif + bold retro cartoon SVG */}
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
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

        {/* Soft cool-gray Demo band with our stronger side-by-side race */}
        <section id="demo" className="border-y border-[#E5E7EB] bg-[#F4F6FA] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
                  {isIt ? "E se il pulsante cambia?" : "What if the button moves?"}
                </h2>
                <p className="mt-2 text-[15px] text-[#4B5563]">
                  {isIt
                    ? "Premi «Simula cambio portale» e confronta un robot tradizionale con Tiflow sulla stessa pagina v2."
                    : "Click “Break portal” and compare a classic RPA bot against Tiflow on the exact same v2 page."}
                </p>
              </div>
            </div>

            <BreakPortalRace locale={locale} />
          </div>
        </section>

        {/* How it works — clean horizontal rows */}
        <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
              {isIt
                ? "Veloce nei giorni normali. Prudentissimo quando qualcosa cambia."
                : "Fast on normal days. Cautious when something changes."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#E5E7EB] pt-10">
            {t.how.steps.map((step, i) => (
              <div key={step.num}>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-[18px] font-bold tracking-[-0.015em] text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4B5563]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Trust */}
        <section className="border-y border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-serif text-[32px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-[#111827]">
              {isIt
                ? "Pensato per dati contabili e regole europee."
                : "Built for accounting data and European rules."}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {t.security.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6"
                >
                  <h3 className="text-[16px] font-bold text-[#111827]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563]">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="prezzi" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-[32px] sm:text-[40px] font-normal leading-[1.1] tracking-[-0.02em] text-[#111827]">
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

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.pricing.plans.map((plan) => {
              const price =
                billing === "annual" ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${
                    plan.highlight
                      ? "border-[#2563EB] bg-[#F8FAFF] ring-1 ring-[#2563EB]"
                      : "border-[#E5E7EB] bg-white"
                  }`}
                >
                  <div>
                    <h3 className="text-[18px] font-bold text-[#111827]">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#4B5563]">
                      {plan.desc}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1 tabular-nums">
                      <span className="font-serif text-[40px] leading-none text-[#111827]">
                        €{price}
                      </span>
                      <span className="text-[14px] text-[#6B7280]">
                        {t.pricing.perMonth}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-[14px] text-[#374151]">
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

        {/* FAQ */}
        <section className="border-t border-[#E5E7EB] bg-[#F4F6FA] py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="font-serif text-[32px] font-normal text-[#111827]">
              {t.faq.title}
            </h2>

            <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {t.faq.items.map((item, idx) => {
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

        {/* Contact / TiTech Digital footer band */}
        <section id="contatti" className="bg-[#111827] text-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.08]">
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

      <footer className="bg-[#0B1220] text-white/60 py-6 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span>Tiflow · Un prodotto TiTech Digital, Novara</span>
          <span>© {new Date().getFullYear()} · titechdigital.it</span>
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
