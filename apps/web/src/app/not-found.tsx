"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function NotFound() {
  const { state } = useApp();
  const isIt = state.locale === "it";

  return (
    <div className="min-h-screen bg-[#F6F5F4] text-[#191918] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md w-full rounded-xl border border-[#EAE9E6] bg-white p-8 shadow-xs space-y-5">
        <div className="flex items-center justify-center gap-2">
          <TiflowLogo className="h-6 w-6" />
          <span className="text-lg font-bold tracking-[-0.02em]">Tiflow</span>
        </div>

        <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
          404 · {isIt ? "Pagina non trovata" : "Page not found"}
        </p>

        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#191918]">
          {isIt ? "Questo indirizzo non esiste" : "This address does not exist"}
        </h1>

        <p className="text-sm text-[#615D59] leading-relaxed">
          {isIt
            ? "La risorsa potrebbe essere stata spostata o rimossa. Torna alla dashboard dei robot o alla pagina principale."
            : "The resource may have been moved or removed. Go back to the robots dashboard or the home page."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066C4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0059A9] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            {isIt ? "Vai alla dashboard" : "Go to dashboard"}
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-[#EAE9E6] bg-white px-4 py-2.5 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] transition"
          >
            {isIt ? "Home pubblica" : "Public home"}
          </Link>
        </div>
      </div>
    </div>
  );
}
