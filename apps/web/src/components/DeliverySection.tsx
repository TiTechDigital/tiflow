"use client";

import React, { useState } from "react";
import { copy, type Locale } from "@/lib/landing-copy";

type Target = "folder" | "email" | "webhook";

const FILES = [
  ["NC-2026-0418.pdf", "142 KB"],
  ["NC-2026-0419.pdf", "118 KB"],
  ["NC-2026-0420.pdf", "126 KB"],
];

/** The morning run on the left, what actually arrives on the right (folder, email or webhook). */
export function DeliverySection({ locale }: { locale: Locale }) {
  const isIt = locale === "it";
  const [target, setTarget] = useState<Target>("folder");
  const steps = copy[locale].how.steps;
  const marks = ["07:00", "07:01", isIt ? "Se cambia" : "If it changes"];
  const targets: { id: Target; label: string; note: string }[] = [
    {
      id: "folder",
      label: isIt ? "Cartella" : "Folder",
      note: isIt ? "PDF, CSV ed Excel archiviati per insegna e mese, su storage S3 in UE." : "PDF, CSV and Excel filed by retailer and month, on EU S3 storage.",
    },
    {
      id: "email",
      label: "Email",
      note: isIt ? "Riepilogo e allegati al team o allo studio, dopo ogni esecuzione." : "Summary and attachments to your team or accountant after every run.",
    },
    {
      id: "webhook",
      label: "Webhook",
      note: isIt ? "Dati in JSON verso il gestionale." : "JSON data sent to your accounting software.",
    },
  ];
  const active = targets.find((x) => x.id === target)!;

  return (
    <section id="funzionamento" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h2 className="max-w-2xl text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
        {isIt ? "Documenti pronti ogni mattina, senza scaricarli a mano." : "Documents ready every morning, without manual downloads."}
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ol className="divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
          {steps.map((step, i) => (
            <li key={step.num} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[5.5rem_1fr]">
              <span className="text-ui font-semibold text-[#0061B8] tabular-nums">{marks[i]}</span>
              <div>
                <h3 className="text-base font-semibold text-[#191918]">{step.title}</h3>
                <p className="mt-1 text-ui leading-[1.55] text-[#615D59]">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-[#191918]">{isIt ? "07:02, la consegna" : "07:02, delivery"}</h3>
            <div role="group" aria-label={isIt ? "Destinazione di consegna" : "Delivery destination"} className="flex rounded-lg bg-[#EAE9E6] p-1">
              {targets.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={x.id === target}
                  onClick={() => setTarget(x.id)}
                  className={`rounded-md px-3 py-1.5 text-sm font-semibold cursor-pointer transition ${
                    x.id === target ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59] hover:text-[#191918]"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 min-h-[232px] rounded-lg border border-[#DAD8D3] bg-white p-5">
            {target === "folder" && (
              <>
                <p className="break-words font-mono text-[13px] text-[#615D59]">caseificio-piemonte/esselunga/2026-12/</p>
                <ul className="mt-3 divide-y divide-[#EAE9E6] font-mono text-sm">
                  {FILES.map(([name, size]) => (
                    <li key={name} className="flex justify-between gap-4 py-3">
                      <span className="text-[#191918]">{name}</span>
                      <span className="text-[#615D59]">{size}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {target === "email" && (
              <div className="text-ui leading-[1.6]">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-b border-[#EAE9E6] pb-3 text-sm">
                  <dt className="text-[#615D59]">{isIt ? "A" : "To"}</dt>
                  <dd className="break-words text-[#191918]">amministrazione@caseificiopiemonte.it</dd>
                  <dt className="text-[#615D59]">{isIt ? "Oggetto" : "Subject"}</dt>
                  <dd className="font-semibold text-[#191918]">{isIt ? "Note di credito Esselunga, 3 documenti" : "Esselunga credit notes, 3 documents"}</dd>
                </dl>
                <p className="mt-3 text-[#191918]">
                  {isIt ? "Buongiorno, il robot ha raccolto 3 note di credito per un totale di 4.445,50 €. Le trovate in allegato." : "Good morning, the robot collected 3 credit notes for a total of €4,445.50. They are attached."}
                </p>
                <p className="mt-3 font-mono text-[13px] leading-[1.7] text-[#615D59]">{FILES.map(([name]) => name).join("  ")}</p>
              </div>
            )}
            {target === "webhook" && (
              <pre className="overflow-x-auto font-mono text-[13px] leading-[1.75] text-[#191918]">{`{
  "event": "run.completed",
  "robot": "esselunga-nc",
  "period": "2026-12",
  "documents": 3,
  "verified": 3,
  "total_eur": 4445.50
}`}</pre>
            )}
          </div>
          <p className="mt-3 text-sm text-[#615D59]">{active.note}</p>
        </div>
      </div>
    </section>
  );
}
