"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useApp } from "@/lib/app-store";
import { copy } from "@/lib/landing-copy";
import { TiflowLogo } from "./TiflowLogo";
import { HeroIllustration } from "./HeroIllustration";
import { HeroSimulator } from "./HeroSimulator";
import { ProductShowcase } from "./ProductShowcase";
import { DeliverySection } from "./DeliverySection";
import { PricingSection } from "./PricingSection";
import { DemoModal } from "./DemoModal";

export function LandingPage() {
  const { state: { locale, activeAccountId }, setLocale, switchAccount } = useApp();
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoOpen, setDemoOpen] = useState(false);

  const t = copy[locale];
  const isIt = locale === "it";

  const openDemoWorkspace = (account: "pmi" | "studio") => {
    if (activeAccountId !== account) switchAccount(account);
    router.push("/dashboard");
  };

  const audiences: { account: "pmi" | "studio"; title: string; body: string; link: string }[] = isIt
    ? [
        {
          account: "pmi",
          title: "Per chi vende alla GDO",
          body: "Note di credito, premi e addebiti di ogni insegna arrivano in una sola cartella. I robot partono alle 07:00 o una volta a settimana e, se mancano documenti attesi, ricevi un avviso.",
          link: "Apri la demo di un caseificio",
        },
        {
          account: "studio",
          title: "Per gli studi commercialisti",
          body: "Filtri i robot per cliente e vedi quali documenti sono già arrivati in studio. Ogni cliente ha un mandato scritto separato e revocabile. I primi portali li configuriamo insieme.",
          link: "Apri la demo di uno studio",
        },
      ]
    : [
        {
          account: "pmi",
          title: "For suppliers to retail chains",
          body: "Credit notes, rebates and deductions from every retailer land in one folder. Robots run at 07:00 or once a week, and you get an alert when expected documents are missing.",
          link: "Open a dairy producer's demo",
        },
        {
          account: "studio",
          title: "For accounting firms",
          body: "Filter robots by client and see which documents have reached your firm. Each client has a separate, revocable written mandate. We set up the first portals with you.",
          link: "Open an accounting firm's demo",
        },
      ];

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
            <HeroSimulator locale={locale} />
          </div>

        </section>

        <ProductShowcase isIt={isIt} />

        <DeliverySection locale={locale} />

        {/* Self-Repair Transparency */}
        <section id="riparazione" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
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
              <div className="rounded-xl bg-[#F6F5F4] p-5 sm:p-8">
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

                <dl className="mt-5 divide-y divide-[#E1DFDC] border-t border-[#E1DFDC] text-ui">
                  {[
                    [isIt ? "Prima" : "Before", isIt ? "Note di credito" : "Credit notes"],
                    [isIt ? "Adesso" : "Now", isIt ? "Documenti contabili" : "Accounting documents"],
                    [isIt ? "Verifica" : "Check", isIt ? "3 documenti su 3" : "3 of 3 documents"],
                  ].map(([label, value]) => (
                    <div className="flex justify-between gap-4 py-3" key={label}>
                      <dt className="text-[#615D59]">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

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
          <table className="mt-8 hidden w-full table-fixed border-b border-[#EAE9E6] text-left text-ui lg:table">
            <thead>
              <tr className="text-sm text-[#615D59]">
                {t.compare.headers.map((h, i) => (
                  <th key={h} scope="col" className={`py-3 pr-6 font-semibold ${i === 3 ? "text-[#0061B8]" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.compare.rows.map((row) => (
                <tr key={row[0]} className="border-t border-[#EAE9E6]">
                  <th scope="row" className="py-4 pr-6 font-normal text-[#191918]">{row[0]}</th>
                  <td className="py-4 pr-6 text-[#615D59]">{row[1]}</td>
                  <td className="py-4 pr-6 text-[#615D59]">{row[2]}</td>
                  <td className="py-4 pr-6 font-semibold text-[#191918]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Two buyers, each with a way into their own demo workspace */}
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {audiences.map((a) => (
              <div key={a.account}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#191918]">{a.title}</h2>
                <p className="mt-3 text-base leading-[1.65] text-[#615D59]">{a.body}</p>
                <button
                  type="button"
                  onClick={() => openDemoWorkspace(a.account)}
                  className="mt-5 inline-flex items-center gap-1.5 text-ui font-semibold text-[#0061B8] hover:underline cursor-pointer"
                >
                  {a.link}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Trust */}
        <section id="sicurezza" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
            {isIt ? "Sicurezza e gestione degli accessi" : "Security and access controls"}
          </h2>

          <div className="mt-8 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
            {t.security.cards.map((card) => (
              <div key={card.title} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr] md:gap-10">
                <h3 className="text-base font-bold text-[#191918]">
                  {card.title}
                </h3>
                <p className="text-base leading-[1.6] text-[#615D59]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-[1.6] text-[#615D59]">
            <strong className="font-semibold text-[#191918]">
              {isIt ? "Limiti del servizio: " : "Service limits: "}
            </strong>
            {isIt
              ? "nessuna integrazione bancaria (PSD2), nessuna gestione fatture SdI, nessuna elusione 2FA."
              : "no bank integrations (PSD2), no SdI e-invoice duplication, no 2FA bypassing."}
          </p>
        </section>

        <PricingSection locale={locale} onDemo={() => setDemoOpen(true)} />

        {/* FAQ */}
        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
            {t.faq.title}
          </h2>

          <div className="divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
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

        {/* Closing: the ask, and who is behind it */}
        <section id="titech" className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8 sm:pb-28">
          <div className="grid gap-12 border-t border-[#191918] pt-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
                {isIt ? "Provalo su due portali reali." : "Try it on two real portals."}
              </h2>
              <p className="mt-4 max-w-md text-base leading-[1.6] text-[#615D59]">{t.finalCta.subtitle}</p>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="mt-7 rounded-[6px] bg-[#0066C4] px-5 py-2.5 text-ui font-semibold text-white hover:bg-[#0061B8] transition cursor-pointer"
              >
                {t.finalCta.primary}
              </button>
            </div>
            <div className="text-base leading-[1.65] text-[#615D59]">
              <h3 className="font-semibold text-[#191918]">TiTech Digital, Novara</h3>
              <p className="mt-2">{t.about.body}</p>
              <address className="mt-5 space-y-1 not-italic">
                <p>Corso Risorgimento, 8 · 28100 Novara (NO)</p>
                <p><a href="mailto:info@titechdigital.it" className="font-semibold text-[#0061B8] hover:underline">info@titechdigital.it</a></p>
                <p><a href="tel:+393509205365" className="font-semibold text-[#0061B8] hover:underline">+39 350 9205365</a></p>
                <p><a href="https://www.titechdigital.it" target="_blank" rel="noreferrer" className="font-semibold text-[#0061B8] hover:underline">titechdigital.it</a></p>
              </address>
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
                <li><Link href="/privacy" className="hover:text-[#191918]">{t.footer.links.privacy}</Link></li>
                <li><Link href="/terms" className="hover:text-[#191918]">{t.footer.links.mandate}</Link></li>
                <li><a href="#sicurezza" className="hover:text-[#191918]">{t.footer.links.security}</a></li>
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
