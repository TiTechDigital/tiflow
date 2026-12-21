"use client";

import React, { useState } from "react";
import {
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { ConnectionStatusBadge, PortalAvatar } from "@/components/app/StatusBadge";
import { useApp } from "@/lib/app-store";

export default function ConnectionsPage() {
  const { state, toggleMandate, reconnectConnection, addConnection } = useApp();
  const isIt = state.locale === "it";

  const [reconnectId, setReconnectId] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newMandate, setNewMandate] = useState(true);
  const [newStoreCreds, setNewStoreCreds] = useState(false);

  const reconnectingConn = state.connections.find((c) => c.id === reconnectId);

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
    setNewMandate(true);
    setNewStoreCreds(false);
    setShowAdd(false);
  };

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.025em] text-[#191918]">
            {isIt ? "Connessioni portali" : "Portal connections"}
          </h1>
          <p className="mt-1 text-[14px] text-[#615D59]">
            {isIt
              ? "Accedi tu stesso in sessione protetta. Nessun robot parte senza mandato scritto attivo."
              : "Sign in yourself via a protected session. No robot runs without an active written mandate."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#315CDB] to-[#244BC2] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(49,92,219,0.65)] hover:brightness-105 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {isIt ? "Collega portale" : "Connect portal"}
        </button>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {state.connections.map((conn) => {
          const linkedCount = state.robots.filter(
            (r) => r.portalConnectionId === conn.id
          ).length;

          return (
            <div
              key={conn.id}
              className="rounded-2xl border border-[#E9EDF0] bg-white p-5 shadow-[0_1px_3px_rgba(16,25,35,0.04)] flex flex-col justify-between gap-4 hover:shadow-[0_8px_24px_-10px_rgba(16,25,35,0.1)] transition"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <PortalAvatar name={conn.name} />
                    <div>
                      <h2 className="text-[16px] font-bold text-[#101923]">
                        {conn.name}
                      </h2>
                      <p className="mt-0.5 font-mono text-[11px] text-[#52606B] break-all">
                        {conn.portalUrl}
                      </p>
                    </div>
                  </div>
                  <ConnectionStatusBadge
                    status={conn.status}
                    locale={state.locale}
                  />
                </div>

                <div className="mt-4 space-y-2 rounded-lg bg-[#F6F5F4] p-3.5 text-[12px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#615D59]">
                      <Lock className="h-3.5 w-3.5" />
                      {isIt ? "Stato sessione (AES-256)" : "Session state (AES-256)"}
                    </span>
                    <span className="font-mono text-[11px] text-[#191918] truncate max-w-[180px]">
                      {conn.sessionMasked}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#615D59]">
                      <KeyRound className="h-3.5 w-3.5" />
                      {isIt ? "Credenziali salvate" : "Stored credentials"}
                    </span>
                    <span className="font-medium text-[#191918]">
                      {conn.credentialsStored
                        ? isIt
                          ? "Sì (opt-in cifrato)"
                          : "Yes (encrypted opt-in)"
                        : isIt
                          ? "No (solo cookie)"
                          : "No (cookies only)"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F0EE] pt-4">
                <label className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#191918] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={conn.mandateAccepted}
                    onChange={() => toggleMandate(conn.id)}
                    className="h-4 w-4 accent-[#0075DE] cursor-pointer"
                  />
                  <ShieldCheck
                    className={`h-3.5 w-3.5 ${
                      conn.mandateAccepted ? "text-[#0F7B6C]" : "text-[#C4554D]"
                    }`}
                  />
                  <span>
                    {conn.mandateAccepted
                      ? isIt
                        ? "Mandato scritto attivo"
                        : "Mandate active"
                      : isIt
                        ? "Mandato mancante"
                        : "Mandate required"}
                  </span>
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#918C86]">
                    {linkedCount} {isIt ? "robot" : "robots"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReconnectId(conn.id)}
                    className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                      conn.status === "connected"
                        ? "border border-[#EAE9E6] bg-white text-[#191918] hover:bg-[#F6F5F4]"
                        : "bg-[#0075DE] text-white hover:bg-[#0061B8]"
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

      {/* Reconnect / 2FA Modal */}
      {reconnectingConn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setReconnectId(null)}
        >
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
                onClick={() => setReconnectId(null)}
                className="rounded-md p-1 text-[#918C86] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#615D59] leading-relaxed">
              {isIt
                ? `Approva il nuovo accesso su ${reconnectingConn.name}. Tiflow salva solo lo stato di sessione cifrato con AES-256.`
                : `Approve a fresh login for ${reconnectingConn.name}. Tiflow only stores the AES-256 encrypted session state.`}
            </p>
            <form onSubmit={handleConfirmReconnect} className="mt-4 space-y-4">
              {reconnectingConn.status === "needs_2fa" && (
                <div>
                  <label className="block text-[12px] font-semibold text-[#191918] mb-1">
                    {isIt ? "Codice OTP (6 cifre demo)" : "OTP code (6-digit demo)"}
                  </label>
                  <input
                    type="text"
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-[14px] tracking-widest outline-none focus:border-[#0075DE]"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full rounded-[6px] bg-[#0075DE] py-2.5 text-[13px] font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
              >
                {isIt ? "Conferma e salva sessione" : "Confirm & save session"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Connection Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowAdd(false)}
        >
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
                className="rounded-md p-1 text-[#918C86] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#191918] mb-1">
                  {isIt ? "Nome portale" : "Portal name"}
                </label>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Es. Pam Panorama Fornitori"
                  className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-[13px] outline-none focus:border-[#0075DE]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#191918] mb-1">
                  URL
                </label>
                <input
                  required
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://fornitori.esempio.it"
                  className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-[12px] outline-none focus:border-[#0075DE]"
                />
              </div>
              <label className="flex items-start gap-2.5 text-[12px] text-[#191918] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newMandate}
                  onChange={(e) => setNewMandate(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0075DE]"
                />
                <span>
                  {isIt
                    ? "Confermo il mandato scritto: autorizzo Tiflow ad accedere a questo portale per conto della mia azienda."
                    : "I confirm the written mandate authorising Tiflow to access this portal on our behalf."}
                </span>
              </label>
              <label className="flex items-start gap-2.5 text-[12px] text-[#615D59] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newStoreCreds}
                  onChange={(e) => setNewStoreCreds(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0075DE]"
                />
                <span>
                  {isIt
                    ? "Opt-in: memorizza credenziali cifrate (AES-256). Altrimenti usa solo cookie di sessione."
                    : "Opt-in: store encrypted credentials (AES-256). Otherwise use session cookies only."}
                </span>
              </label>
              <button
                type="submit"
                className="w-full rounded-[6px] bg-[#0075DE] py-2.5 text-[13px] font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
              >
                {isIt ? "Salva connessione" : "Save connection"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
