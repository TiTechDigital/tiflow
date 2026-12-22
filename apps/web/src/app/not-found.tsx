"use client";

import React from "react";
import Link from "next/link";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function NotFound() {
  const { state } = useApp();
  const isIt = state.locale === "it";

  return (
    <div className="min-h-screen bg-white text-[#191918] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md w-full space-y-5">
        <div className="flex items-center justify-center gap-2">
          <TiflowLogo className="h-6 w-6" />
          <span className="text-lg font-bold tracking-[-0.02em]">Tiflow</span>
        </div>

        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#191918]">
          {isIt ? "Pagina non trovata" : "Page not found"}
        </h1>

        <p className="text-sm text-[#615D59] leading-relaxed">
          {isIt
            ? "L’indirizzo non esiste o è cambiato."
            : "This address does not exist or has changed."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066C4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0059A9] transition"
          >
            {isIt ? "Vai ai robot" : "Go to robots"}
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-[#EAE9E6] bg-white px-4 py-2.5 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] transition"
          >
            {isIt ? "Torna al sito" : "Back to site"}
          </Link>
        </div>
      </div>
    </div>
  );
}
