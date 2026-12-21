"use client";

import React from "react";
import { ConnectionStatus, Locale, RobotStatus } from "@/lib/app-types";

export function RobotStatusBadge({
  status,
  locale,
}: {
  status: RobotStatus;
  locale: Locale;
}) {
  const isIt = locale === "it";
  const map: Record<
    RobotStatus,
    { label: string; dot: string; className: string }
  > = {
    healthy: {
      label: isIt ? "Sano" : "Healthy",
      dot: "bg-[#066F68]",
      className: "bg-[#E6F4F2] text-[#066F68] border border-[#C3E5E1]",
    },
    repairing: {
      label: isIt ? "Riparazione…" : "Repairing…",
      dot: "bg-[#315CDB] animate-pulse",
      className: "bg-[#EEF2FF] text-[#315CDB] border border-[#C7D2FE]",
    },
    paused: {
      label: isIt ? "In pausa" : "Paused",
      dot: "bg-[#64748B]",
      className: "bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]",
    },
    needs_attention: {
      label: isIt ? "Attenzione" : "Needs attention",
      dot: "bg-[#DC2626] animate-pulse",
      className: "bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]",
    },
  };

  const item = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${item.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
      {item.label}
    </span>
  );
}

export function ConnectionStatusBadge({
  status,
  locale,
}: {
  status: ConnectionStatus;
  locale: Locale;
}) {
  const isIt = locale === "it";
  const map: Record<
    ConnectionStatus,
    { label: string; dot: string; className: string }
  > = {
    connected: {
      label: isIt ? "Connesso" : "Connected",
      dot: "bg-[#066F68]",
      className: "bg-[#E6F4F2] text-[#066F68] border border-[#C3E5E1]",
    },
    expired: {
      label: isIt ? "Scaduto" : "Expired",
      dot: "bg-[#64748B]",
      className: "bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]",
    },
    needs_2fa: {
      label: isIt ? "Richiede 2FA" : "Needs 2FA",
      dot: "bg-[#D97706] animate-pulse",
      className: "bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]",
    },
  };
  const item = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${item.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
      {item.label}
    </span>
  );
}

export function PortalAvatar({ name }: { name: string }) {
  const lower = name.toLowerCase();
  const palette = lower.includes("esselunga")
    ? { bg: "bg-[#EEF2FF]", text: "text-[#315CDB]", ring: "border-[#C7D2FE]", code: "ES" }
    : lower.includes("coop")
      ? { bg: "bg-[#FEF2F2]", text: "text-[#DC2626]", ring: "border-[#FECACA]", code: "CO" }
      : lower.includes("conad")
        ? { bg: "bg-[#FFFBEB]", text: "text-[#D97706]", ring: "border-[#FDE68A]", code: "CN" }
        : lower.includes("carrefour")
          ? { bg: "bg-[#E6F4F2]", text: "text-[#066F68]", ring: "border-[#C3E5E1]", code: "CR" }
          : lower.includes("bennet")
            ? { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]", ring: "border-[#DDD6FE]", code: "BN" }
            : { bg: "bg-[#F1F5F9]", text: "text-[#25313C]", ring: "border-[#E2E8F0]", code: name.slice(0, 2).toUpperCase() };

  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-[11px] font-bold ${palette.bg} ${palette.text} ${palette.ring}`}
    >
      {palette.code}
    </span>
  );
}
