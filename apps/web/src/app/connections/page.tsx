"use client";

import { Dialog } from "@/components/app/Dialog";
import React, { useState } from "react";
import {
  KeyRound,
  Clock,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { ConnectionStatusBadge } from "@/components/app/StatusBadge";
import { useApp } from "@/lib/app-store";

export default function ConnectionsPage() {
  const { state, toggleMandate, reconnectConnection, addConnection } = useApp();
  const isIt = state.locale === "it";

  const [reconnectId, setReconnectId] = useState<string | null>(null);
  const [mandateId, setMandateId] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newMandate, setNewMandate] = useState(false);
  const [newStoreCreds, setNewStoreCreds] = useState(false);

  const reconnectingConn = state.connections.find((c) => c.id === reconnectId);
  const mandateConn = state.connections.find((c) => c.id === mandateId);

  const handleConfirmReconnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reconnectId) return;
    reconnectConnection(reconnectId);
    setOtpCode("");
    setReconnectId(null);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUrl.trim()) return;
    addConnection({
      name: newName.trim(),
      portalUrl: newUrl.trim(),
      mandateAccepted: newMandate,
      credentialsStored: newStoreCreds,
    });
    setNewName("");
    setNewUrl("");
    setNewMandate(false);
    setNewStoreCreds(false);
    setShowAdd(false);
  };

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">
            {isIt ? "Connessioni" : "Portal connections"}
          </h1>
          <p className="mt-1 text-ui text-[#615D59]">
            {isIt
              ? "Controlla gli accessi e i mandati dei portali collegati."
              : "Check access and mandates for each linked portal."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {isIt ? "Collega portale" : "Connect portal"}
        </button>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-3 xl:grid-cols-2">
        {state.connections.map((conn) => {
          const linkedCount = state.robots.filter(
            (r) => r.portalConnectionId === conn.id
          ).length;

          return (
            <div
              key={conn.id}
              className="border-t border-[#D4D3D0] bg-white py-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-[#191918]">
                      {conn.name}
                    </h2>
                    <p className="mt-0.5 font-mono text-caption text-[var(--ink-subtle)] break-all">
                      {conn.portalUrl}
                    </p>
                  </div>
                  <ConnectionStatusBadge
                    status={conn.status}
                    locale={state.locale}
                  />
                </div>

                <div className="mt-4 space-y-3 border-y border-[#EAE9E6] py-4 text-caption">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#615D59]">
                      <Clock className="h-3.5 w-3.5" />
                      {isIt ? "Ultima verifica" : "Last verified"}
                    </span>
                    <span className="text-caption font-medium text-[#191918] tabular-nums">
                      {conn.lastVerifiedAt
                        ? new Date(conn.lastVerifiedAt).toLocaleString(isIt ? "it-IT" : "en-GB", { dateStyle: "medium", timeStyle: "short" })
                        : "—"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#615D59]">
                      <KeyRound className="h-3.5 w-3.5" />
                      {isIt ? "Credenziali salvate" : "Stored credentials"}
                    </span>
                    <span className="font-medium text-[#191918]">
                      {conn.credentialsStored
                        ? isIt
                          ? "Sì, con autorizzazione"
                          : "Yes, with consent"
                        : isIt
                          ? "No (solo cookie)"
                          : "No (cookies only)"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-caption font-semibold text-[#191918] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={conn.mandateAccepted}
                    onChange={() => toggleMandate(conn.id)}
                    className="h-4 w-4 accent-[#0066C4] cursor-pointer shrink-0"
                  />
                  <ShieldCheck
                    className={`h-3.5 w-3.5 shrink-0 ${
                      conn.mandateAccepted ? "text-[#086759]" : "text-[#A83930]"
                    }`}
                  />
                  <span className="whitespace-nowrap">
                    {conn.mandateAccepted
                      ? isIt
                        ? "Mandato scritto attivo"
                        : "Mandate active"
                      : isIt
                        ? "Mandato mancante"
                        : "Mandate required"}
                  </span>
                </label>

                <div className="flex items-center justify-between sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMandateId(conn.id)}
                    className="rounded-[6px] border border-[#EAE9E6] bg-white px-2.5 py-1.5 text-caption font-medium text-[#615D59] hover:text-[#191918] hover:bg-[#F6F5F4] cursor-pointer whitespace-nowrap"
                  >
                    {isIt ? "Mandato" : "Mandate"}
                  </button>
                  <span className="text-caption text-[var(--ink-subtle)] whitespace-nowrap">
                    {linkedCount} {isIt ? "robot" : "robots"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReconnectId(conn.id)}
                    className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-caption font-semibold transition cursor-pointer whitespace-nowrap ${
                      conn.status === "connected"
                        ? "border border-[#EAE9E6] bg-white text-[#191918] hover:bg-[#F6F5F4]"
                        : "bg-[#0066C4] text-white hover:bg-[#0061B8]"
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {conn.status === "needs_2fa"
                      ? isIt
                        ? "Completa 2FA"
                        : "Complete 2FA"
                      : isIt
                        ? "Riconnetti"
                        : "Reconnect"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Printable Mandate Receipt Dialog */}
      {mandateConn && (
        <Dialog label={mandateConn.name} onDismiss={() => setMandateId(null)}>
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-[#EAE9E6] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#191918]">
                {isIt ? "Ricevuta mandato scritto" : "Written mandate record"}
              </h3>
              <button
                type="button"
                onClick={() => setMandateId(null)}
                aria-label={isIt ? "Chiudi" : "Close"}
                className="rounded-md p-1 text-[var(--ink-subtle)] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="space-y-2 rounded-lg bg-[#F6F5F4] p-4 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-[#615D59]">{isIt ? "Azienda" : "Company"}</dt>
                <dd className="font-semibold text-[#191918] text-right">{state.settings.companyName}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#615D59]">{isIt ? "Portale" : "Portal"}</dt>
                <dd className="font-semibold text-[#191918] text-right">{mandateConn.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#615D59]">URL</dt>
                <dd className="font-mono text-xs text-[#191918] text-right break-all">{mandateConn.portalUrl}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#615D59]">{isIt ? "Stato" : "Status"}</dt>
                <dd className={`font-semibold ${mandateConn.mandateAccepted ? "text-[#086759]" : "text-[#A83930]"}`}>
                  {mandateConn.mandateAccepted
                    ? isIt
                      ? `Attivo (${mandateConn.mandateAcceptedAt ?? "—"})`
                      : `Active (${mandateConn.mandateAcceptedAt ?? "—"})`
                    : isIt
                      ? "Revocato / mancante"
                      : "Revoked / missing"}
                </dd>
              </div>
            </dl>

            <p className="text-caption leading-relaxed text-[#615D59]">
              {isIt
                ? "Il cliente autorizza Tiflow (TiTech Digital, Novara) ad accedere esclusivamente ai documenti contabili del portale indicato. Il mandato è revocabile in qualsiasi momento e disattiva immediatamente i robot collegati."
                : "The client authorises Tiflow (TiTech Digital, Novara) to collect accounting documents exclusively from the portal above. Revoking this mandate immediately pauses all linked robots."}
            </p>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setMandateId(null)}
                className="rounded-[6px] border border-[#EAE9E6] bg-white px-3.5 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
              >
                {isIt ? "Chiudi" : "Close"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-[6px] bg-[#0066C4] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
              >
                {isIt ? "Stampa / PDF" : "Print / PDF"}
              </button>
            </div>
          </div>
        </Dialog>
      )}

      {/* Reconnect / 2FA Modal */}
      {reconnectingConn && (
        <Dialog label={reconnectingConn.name} onDismiss={() => { setReconnectId(null); setOtpCode(""); }}>
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-[#EAE9E6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[17px] font-bold text-[#191918]">
                {reconnectingConn.status === "needs_2fa"
                  ? isIt
                    ? "Completa verifica 2FA"
                    : "Complete 2FA verification"
                  : isIt
                    ? "Riconnetti sessione"
                    : "Reconnect session"}
              </h3>
              <button
                type="button"
                onClick={() => { setReconnectId(null); setOtpCode(""); }}
                aria-label={isIt ? "Chiudi" : "Close"}
                className="rounded-md p-1 text-[var(--ink-subtle)] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-[#615D59] leading-relaxed">
              {isIt
                ? `Simulazione di accesso a ${reconnectingConn.name}. Non inserire codici reali.`
                : `Simulated login for ${reconnectingConn.name}. Do not enter real codes.`}
            </p>
            <form onSubmit={handleConfirmReconnect} className="mt-4 space-y-4">
              {reconnectingConn.status === "needs_2fa" && (
                <div>
                  <label htmlFor="field-1" className="block text-caption font-semibold text-[#191918] mb-1">
                    {isIt ? "Codice di prova (6 cifre)" : "Demo code (6 digits)"}
                  </label>
                  <input
                    id="field-1"
                    type="text"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-ui tracking-widest outline-none focus:border-[#0066C4]"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full rounded-[6px] bg-[#0066C4] py-2.5 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
              >
                {isIt ? "Conferma accesso" : "Confirm sign-in"}
              </button>
            </form>
          </div>
        </Dialog>
      )}

      {/* Add Connection Modal */}
      {showAdd && (
        <Dialog label={isIt ? "Nuovo portale" : "New portal"} onDismiss={() => setShowAdd(false)}>
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-[#EAE9E6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[17px] font-bold text-[#191918]">
                {isIt ? "Collega un nuovo portale" : "Connect a new portal"}
              </h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                aria-label={isIt ? "Chiudi" : "Close"}
                className="rounded-md p-1 text-[var(--ink-subtle)] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label htmlFor="field-2" className="block text-caption font-semibold text-[#191918] mb-1">
                  {isIt ? "Nome portale" : "Portal name"}
                </label>
                <input
                  id="field-2"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Es. Pam Panorama Fornitori"
                  className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
                />
              </div>
              <div>
                <label htmlFor="field-3" className="block text-caption font-semibold text-[#191918] mb-1">
                  URL
                </label>
                <input
                  id="field-3"
                  required
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://fornitori.esempio.it"
                  className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-caption outline-none focus:border-[#0066C4]"
                />
              </div>
              <label className="flex items-start gap-2.5 text-caption text-[#191918] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newMandate}
                  onChange={(e) => setNewMandate(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0066C4]"
                />
                <span>
                  {isIt
                    ? "Confermo il mandato scritto: autorizzo Tiflow ad accedere a questo portale per conto della mia azienda."
                    : "I confirm the written mandate authorising Tiflow to access this portal on our behalf."}
                </span>
              </label>
              <label className="flex items-start gap-2.5 text-caption text-[#615D59] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newStoreCreds}
                  onChange={(e) => setNewStoreCreds(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0066C4]"
                />
                <span>
                  <span className="block font-semibold text-[#191918]">
                    {isIt ? "Salva le credenziali (facoltativo)" : "Store credentials (optional)"}
                  </span>
                  {isIt
                    ? "Se non selezionato, Tiflow usa solo i cookie di sessione."
                    : "If unchecked, Tiflow uses session cookies only."}
                </span>
              </label>
              <button
                type="submit"
                className="w-full rounded-[6px] bg-[#0066C4] py-2.5 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
              >
                {isIt ? "Salva connessione" : "Save connection"}
              </button>
            </form>
          </div>
        </Dialog>
      )}
    </AppShell>
  );
}
