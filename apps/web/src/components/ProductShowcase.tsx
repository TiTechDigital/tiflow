"use client";

import React, { useState } from "react";

type Tab = "dashboard" | "repair" | "connections";

/**
 * The real app with sample data, switchable by tab. Every screen size shows the
 * desktop screenshot; tapping it opens the full-size image for zooming.
 */
export function ProductShowcase({ isIt }: { isIt: boolean }) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const loc = isIt ? "it" : "en";
  const tabs: { id: Tab; label: string; caption: string }[] = isIt
    ? [
        { id: "dashboard", label: "Robot", caption: "Tutti i robot con stato e ultima esecuzione. Quello che richiede attenzione è in evidenza." },
        { id: "repair", label: "Riparazioni", caption: "Cosa è cambiato e quanto è affidabile la nuova procedura. Sotto la soglia, il robot si ferma e decidi tu." },
        { id: "connections", label: "Connessioni", caption: "Accesso e mandato scritto per ogni portale." },
      ]
    : [
        { id: "dashboard", label: "Robots", caption: "Every robot with status and last run. The one that needs attention stands out." },
        { id: "repair", label: "Repairs", caption: "What changed and how reliable the new procedure is. Below the threshold, the robot stops and you decide." },
        { id: "connections", label: "Connections", caption: "Access and written mandate for each portal." },
      ];
  const active = tabs.find((x) => x.id === tab)!;

  return (
    <div className="bg-[#F6F5F4]">
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
              {isIt ? "Il pannello di controllo" : "The control panel"}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-[1.6] text-[#615D59]">
              {isIt
                ? "Questa è l’app vera, con dati di esempio: stati, riparazioni e mandati in un solo posto."
                : "This is the real app with sample data: statuses, repairs and mandates in one place."}
            </p>
          </div>
          <div role="group" aria-label={isIt ? "Schermate del prodotto" : "Product screens"} className="flex self-start rounded-lg bg-[#EAE9E6] p-1 sm:self-auto">
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={tab === x.id}
                onClick={() => setTab(x.id)}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold cursor-pointer transition ${
                  tab === x.id ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59] hover:text-[#191918]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <figure className="mt-8">
          <a
            href={`/product/${tab}-${loc}.webp`}
            target="_blank"
            rel="noopener"
            aria-label={isIt ? "Apri la schermata a grandezza piena" : "Open the screenshot at full size"}
            className="block overflow-hidden rounded-lg bg-white notion-frame sm:rounded-xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/product/${tab}-${loc}.webp`}
              alt={active.caption}
              width={2560}
              height={1600}
              loading="lazy"
              className="block h-auto w-full"
            />
          </a>
          <p className="mt-2 text-center text-caption text-[#615D59] sm:hidden">
            {isIt ? "Tocca l’immagine per ingrandirla" : "Tap the image to enlarge it"}
          </p>
          <figcaption className="mx-auto mt-4 max-w-md text-center text-sm leading-[1.55] text-[#615D59] sm:max-w-none">
            {active.caption}
          </figcaption>
        </figure>
      </section>
    </div>
  );
}
