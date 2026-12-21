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
      label: isIt ? "Operativo" : "Healthy",
      dot: "bg-[#0F7B6C]",
      className: "bg-[#E6F4F1] text-[#086759]",
    },
    repairing: {
      label: isIt ? "Riparazione…" : "Repairing…",
      dot: "bg-[#0066C4] animate-pulse",
      className: "bg-[#EBF5FE] text-[#0066C4]",
    },
    paused: {
      label: isIt ? "In pausa" : "Paused",
      dot: "bg-[#918C86]",
      className: "bg-[#F1F0EE] text-[#615D59]",
    },
    needs_attention: {
      label: isIt ? "Attenzione" : "Needs attention",
      dot: "bg-[#C4554D]",
      className: "bg-[#FDF2F0] text-[#A83930]",
    },
  };

  const item = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-caption font-semibold whitespace-nowrap ${item.className}`}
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
      dot: "bg-[#0F7B6C]",
      className: "bg-[#E6F4F1] text-[#086759]",
    },
    expired: {
      label: isIt ? "Scaduto" : "Expired",
      dot: "bg-[#918C86]",
      className: "bg-[#F1F0EE] text-[#615D59]",
    },
    needs_2fa: {
      label: isIt ? "Richiede 2FA" : "Needs 2FA",
      dot: "bg-[#D97706]",
      className: "bg-[#FEF3C7] text-[#92400E]",
    },
  };
  const item = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-caption font-semibold whitespace-nowrap ${item.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
      {item.label}
    </span>
  );
}
