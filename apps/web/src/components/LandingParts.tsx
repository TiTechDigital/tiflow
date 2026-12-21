"use client";

import React, { useState } from "react";

/** Short robot-path connector (dashed line ending in a node), echoing the hero drawing. */
export function PathDivider() {
  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <svg width="12" height="72" viewBox="0 0 12 72" fill="none">
        <line x1="6" y1="0" x2="6" y2="54" stroke="#0066C4" strokeWidth="1.6" strokeDasharray="4 5" strokeLinecap="round" />
        <circle cx="6" cy="64" r="5" fill="#FFFFFF" stroke="#0066C4" strokeWidth="1.6" />
        <circle cx="6" cy="64" r="2" fill="#0066C4" />
      </svg>
    </div>
  );
}

/** Four product facts as large numerals: typographic contrast, no invented statistics. */
export function FactStrip({ isIt }: { isIt: boolean }) {
  const facts = isIt
    ? [
        ["07:00", "Documenti in cartella ogni mattina, prima che inizi la giornata."],
        ["0,80", "Soglia di affidabilità. Sotto questo valore il robot si ferma e ti chiede di intervenire."],
        ["AES-256", "Cookie e sessioni cifrati a riposo. Le password solo se il cliente lo richiede."],
        ["UE", "Hosting in Unione Europea. Dati personali mascherati prima dell’analisi IA."],
      ]
    : [
        ["07:00", "Documents in your folder every morning, before the day starts."],
        ["0.80", "Confidence threshold. Below it, the robot stops and asks you to review."],
        ["AES-256", "Cookies and sessions encrypted at rest. Passwords only if the client asks."],
        ["EU", "Hosted in the European Union. Personal data masked before AI analysis."],
      ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
        {facts.map(([value, text]) => (
          <div key={value} className="border-t-2 border-[#191918] pt-4">
            <dt className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.03em] text-[#191918] tabular-nums">
              {value}
            </dt>
            <dd className="mt-3 text-sm leading-[1.55] text-[#615D59]">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

type ShowTab = "dashboard" | "repair" | "connections";

/** The real app (screenshots with sample data) in a browser frame, switchable by tab. */
export function ProductShowcase({ isIt }: { isIt: boolean }) {
  const [tab, setTab] = useState<ShowTab>("dashboard");
  const loc = isIt ? "it" : "en";
  const tabs: { id: ShowTab; label: string; caption: string }[] = isIt
    ? [
        { id: "dashboard", label: "Robot", caption: "Tutti i robot con stato e ultima esecuzione. Quello che richiede attenzione sale subito in evidenza." },
        { id: "repair", label: "Riparazioni", caption: "Cosa è cambiato, quanto è affidabile la nuova procedura e la proposta da approvare. Sotto la soglia, il robot si ferma." },
        { id: "connections", label: "Connessioni", caption: "Accesso e mandato scritto per ogni portale, con il cliente a cui appartiene." },
      ]
    : [
        { id: "dashboard", label: "Robots", caption: "Every robot with status and last run. The one that needs attention comes first." },
        { id: "repair", label: "Repairs", caption: "What changed, how reliable the new procedure is, and the proposal to approve. Below the threshold, the robot stops." },
        { id: "connections", label: "Connections", caption: "Access and written mandate for each portal, with the client it belongs to." },
      ];
  const active = tabs.find((x) => x.id === tab)!;

  return (
    <div className="bg-[#F6F5F4]">
      <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
              {isIt ? "Documenti pronti ogni mattina, senza scaricarli a mano." : "Documents ready every morning, without manual downloads."}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-[1.6] text-[#615D59]">
              {isIt
                ? "Il robot entra nel portale all’orario scelto e controlla i documenti prima della consegna. Qui sotto c’è l’app vera, con dati di esempio."
                : "The robot signs in at the time you choose and checks the documents before delivery. Below is the real app with sample data."}
            </p>
          </div>
          <div role="tablist" aria-label={isIt ? "Schermate del prodotto" : "Product screens"} className="inline-flex shrink-0 rounded-lg bg-[#EAE9E6] p-1">
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={tab === x.id}
                onClick={() => setTab(x.id)}
                className={`rounded-md px-3.5 py-1.5 text-sm font-semibold cursor-pointer transition ${
                  tab === x.id ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <figure className="mt-8 overflow-hidden rounded-xl bg-white notion-frame">
          <div className="flex items-center gap-2 border-b border-[#EAE9E6] bg-[#FAF9F7] px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#E1DFDC]" />
            <span className="size-2.5 rounded-full bg-[#E1DFDC]" />
            <span className="size-2.5 rounded-full bg-[#E1DFDC]" />
            <span className="ml-3 text-caption text-[#615D59]">Tiflow · Caseificio Piemonte Srl · demo</span>
          </div>
          <div className="overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/product/${tab}-${loc}.webp`}
              alt={active.caption}
              width={2560}
              height={1600}
              loading="lazy"
              className="block h-auto w-full min-w-[860px] sm:min-w-0"
            />
          </div>
          <p className="border-t border-[#EAE9E6] bg-[#FAF9F7] px-5 py-2 text-caption text-[#615D59] sm:hidden">
            {isIt ? "Scorri di lato per vedere tutta la schermata →" : "Swipe sideways to see the full screen →"}
          </p>
          <figcaption className="border-t border-[#EAE9E6] px-5 py-3.5 text-sm text-[#615D59]">{active.caption}</figcaption>
        </figure>
      </section>
    </div>
  );
}
