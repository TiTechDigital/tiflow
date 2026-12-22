"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { Dialog } from "@/components/app/Dialog";
import { ConnectionStatusBadge, RobotStatusBadge } from "@/components/app/StatusBadge";
import { useApp } from "@/lib/app-store";

export default function AttentionPage() {
  const { state, approveRepairProposal, reconnectConnection, toggleMandate } =
    useApp();
  const isIt = state.locale === "it";

  const [otpConnId, setOtpConnId] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");

  const pendingRepairs = state.robots.flatMap((robot) =>
    robot.repairNotes
      .filter((n) => !n.applied)
      .map((note) => ({ robot, note }))
  );

  const pendingConnections = state.connections.filter(
    (c) => c.status !== "connected" || !c.mandateAccepted
  );

  const totalItems = pendingRepairs.length + pendingConnections.length;
  const activeOtpConn = state.connections.find((c) => c.id === otpConnId);

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpConnId) return;
    reconnectConnection(otpConnId);
    setOtpCode("");
    setOtpConnId(null);
  };

  return (
    <AppShell>
      <div>
        <h1 className="page-title">
          {isIt ? "Richiede attenzione" : "Needs attention"}
        </h1>
        <p className="mt-0.5 text-sm text-[#615D59]">
          {isIt
            ? "Le decisioni che aspettano te: riparazioni incerte, accessi e mandati."
            : "Decisions waiting for you: uncertain repairs, sign-ins and mandates."}
        </p>
      </div>

      {totalItems === 0 ? (
        <div className="mt-8 rounded-xl border border-[#EAE9E6] bg-[#F6F5F4] p-10 text-center">
          <p className="text-base font-bold text-[#191918]">
            {isIt ? "Tutto in ordine" : "All clear"}
          </p>
          <p className="mt-1 text-sm text-[#615D59]">
            {isIt
              ? "Nessun robot in pausa e tutte le connessioni sono attive."
              : "No paused robots and all portal connections are healthy."}
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex items-center gap-1.5 rounded-[6px] bg-white border border-[#EAE9E6] px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#FAF9F7]"
          >
            {isIt ? "Torna ai robot" : "Back to robots"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
          {/* Low-confidence Repair Proposals */}
          {pendingRepairs.map(({ robot, note }) => (
            <div
              key={note.id}
              className="space-y-4 py-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div>
                    <p className="flex flex-wrap items-center gap-2 text-base font-semibold text-[#191918]">
                      {robot.name}
                      <RobotStatusBadge status="needs_attention" locale={state.locale} />
                    </p>
                    <p className="mt-1 text-caption text-[#615D59]">
                      {isIt ? "Riparazione in pausa, serve la tua approvazione." : "Repair paused, waiting for your approval."}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/robots/${robot.id}`}
                  className="text-caption font-semibold text-[#0066C4] hover:underline"
                >
                  {isIt ? "Apri robot" : "Open robot"}
                </Link>
              </div>

              <p className="text-sm leading-relaxed text-[#191918]">
                {isIt ? note.summaryIt : note.summaryEn}
              </p>

              <div className="rounded-lg bg-[#F6F5F4] p-3.5 font-mono text-xs space-y-1 overflow-x-auto">
                <div className="text-[#A83930]">- {note.oldSelector}</div>
                <div className="text-[#0F7B6C]">+ {note.newSelector}</div>
              </div>

              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => approveRepairProposal(robot.id, note.id)}
                  className="rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
                >
                  {isIt ? "Approva e riprendi robot" : "Approve & resume robot"}
                </button>
              </div>
            </div>
          ))}

          {/* Pending 2FA / Expired / Mandate Connections */}
          {pendingConnections.map((conn) => (
            <div
              key={conn.id}
              className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
            >
              <div>
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-base font-semibold text-[#191918]">
                    {conn.name}
                    <ConnectionStatusBadge status={conn.status} locale={state.locale} />
                  </p>
                  <p className="mt-1 text-caption text-[#615D59]">
                    {!conn.mandateAccepted
                      ? isIt
                        ? "Mandato scritto mancante: nessun robot può avviarsi."
                        : "Missing written mandate: linked robots cannot run."
                      : conn.status === "needs_2fa"
                        ? isIt
                          ? "In attesa di verifica OTP a due fattori dal cliente."
                          : "Waiting for client 2FA verification."
                        : isIt
                          ? "Sessione scaduta: riconnetti per riprendere."
                          : "Session expired: reconnect to resume."}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {!conn.mandateAccepted && (
                  <button
                    type="button"
                    onClick={() => toggleMandate(conn.id)}
                    className="rounded-[6px] border border-[#EAE9E6] bg-white px-3.5 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                  >
                    {isIt ? "Conferma mandato" : "Accept mandate"}
                  </button>
                )}
                {conn.status !== "connected" && (
                  <button
                    type="button"
                    onClick={() => setOtpConnId(conn.id)}
                    className="rounded-[6px] bg-[#0066C4] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
                  >
                    {conn.status === "needs_2fa"
                      ? isIt
                        ? "Completa 2FA"
                        : "Complete 2FA"
                      : isIt
                        ? "Riconnetti"
                        : "Reconnect"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeOtpConn && (
        <Dialog
          label={activeOtpConn.name}
          onDismiss={() => setOtpConnId(null)}
        >
          <div className="rounded-lg border border-[#EAE9E6] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#191918]">
                {activeOtpConn.status === "needs_2fa"
                  ? isIt
                    ? "Verifica 2FA"
                    : "2FA Verification"
                  : isIt
                    ? "Riconnetti sessione"
                    : "Reconnect session"}
              </h2>
              <button
                type="button"
                onClick={() => setOtpConnId(null)}
                className="rounded-md p-1 text-[#615D59] hover:bg-[#F6F5F4]"
                aria-label={isIt ? "Chiudi" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-[#615D59]">
              {activeOtpConn.name}
            </p>
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              {activeOtpConn.status === "needs_2fa" && (
                <input
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-[6px] border border-[#D4D3D0] px-3 py-2 font-mono text-base tracking-widest outline-none focus:border-[#0066C4]"
                />
              )}
              <button
                type="submit"
                className="w-full rounded-[6px] bg-[#0066C4] py-2.5 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
              >
                {isIt ? "Conferma" : "Confirm"}
              </button>
            </form>
          </div>
        </Dialog>
      )}
    </AppShell>
  );
}
