"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { copy, Locale } from "@/lib/landing-copy";

export function DemoModal({
  onClose,
  locale,
}: {
  onClose: () => void;
  locale: Locale;
}) {
  const t = copy[locale].modal;
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [portals, setPortals] = useState<string>(t.portalsOptions[1]);
  const [note, setNote] = useState("");
  const [delivery, setDelivery] = useState<"idle" | "copied" | "manual" | "draft">("idle");
  const it = locale === "it";
  const body = [
    company.trim(), email.trim(), portals, note.trim(),
  ].filter(Boolean).join("\r\n");
  const draft = [t.title, "info@titechdigital.it", body].join("\r\n\r\n");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter?.getAttribute("value") === "copy") {
      try {
        await navigator.clipboard.writeText(draft);
        setDelivery("copied");
      } catch {
        setDelivery("manual");
      }
      return;
    }
    setDelivery("draft");
    window.location.href = `mailto:info@titechdigital.it?subject=${encodeURIComponent(t.title)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="demo-heading"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white backdrop:bg-zinc-950/45"
    >
      <div className="relative p-6">
        <button type="button" onClick={onClose} aria-label={t.close}
          className="absolute right-4 top-4 rounded-lg p-2 hover:bg-zinc-100">
          <X className="size-4" />
        </button>
        <h2 id="demo-heading" className="pr-10 text-lg font-semibold">{t.title}</h2>
        <p className="mt-2 text-sm text-[#615D59]">{t.subtitle}</p>
        <form onSubmit={handleSubmit} onChange={() => setDelivery("idle")} className="mt-5 space-y-4">
          <div>
            <label htmlFor="demo-email" className="block text-xs font-medium text-zinc-700 mb-1.5">
              {t.emailLabel}
            </label>
            <input
              type="email"
              required
              id="demo-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>

          <div>
            <label htmlFor="demo-company" className="block text-xs font-medium text-zinc-700 mb-1.5">
              {t.companyLabel}
            </label>
            <input
              type="text"
              required
              id="demo-company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={t.companyPlaceholder}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>

          <div>
            <label htmlFor="demo-portals" className="block text-xs font-medium text-zinc-700 mb-1.5">
              {t.portalsLabel}
            </label>
            <select
              id="demo-portals"
              value={portals}
              onChange={(e) => setPortals(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            >
              {t.portalsOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="demo-note" className="block text-xs font-medium text-zinc-700 mb-1.5">
              {t.noteLabel}
            </label>
            <textarea
              maxLength={500}
              rows={2}
              id="demo-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.notePlaceholder}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#0066C4] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0061B8] cursor-pointer"
          >
            {t.submit}
          </button>
          <button type="submit" value="copy"
            className="block w-full py-2 text-sm font-semibold text-[#0059A9] hover:underline">
            {it ? "Copia la richiesta" : "Copy request"}
          </button>
          <div role="status" className="text-sm text-[#615D59] empty:hidden">
            {delivery === "draft" && (it
              ? "Invia la bozza dalla tua app di posta. Se non si apre, copia la richiesta."
              : "Send the draft in your email app. If it didn’t open, copy the request.")}
            {delivery === "copied" && (it
              ? "Richiesta copiata. Incollala in un’email a info@titechdigital.it."
              : "Request copied. Paste it into an email to info@titechdigital.it.")}
            {delivery === "manual" && (
              <label>
                {it ? "Seleziona e copia il testo" : "Select and copy the text"}
                <textarea className="mt-2 w-full rounded-md border p-2" rows={6}
                  readOnly value={draft} onFocus={event => event.target.select()} />
              </label>
            )}
          </div>
        </form>
      </div>
    </dialog>
  );
}
