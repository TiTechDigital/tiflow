"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isIt = useApp().state.locale === "it";

  useEffect(() => {
    void error;
  }, [error]);

  return (
    <div className="min-h-screen bg-white text-[#191918] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md w-full space-y-5">
        <div className="flex items-center justify-center gap-2">
          <TiflowLogo className="h-6 w-6" />
          <span className="text-lg font-bold tracking-[-0.02em]">Tiflow</span>
        </div>

        <h1 className="text-xl font-bold tracking-[-0.02em] text-[#191918]">
          {isIt ? "Qualcosa è andato storto" : "Something went wrong"}
        </h1>

        <p className="text-sm text-[#615D59] leading-relaxed">
          {isIt ? "Riprova, oppure torna ai robot. I dati salvati non sono cambiati." : "Try again, or go back to your robots. Your saved data has not changed."}
        </p>

        {error.digest && (
          <p className="font-mono text-xs text-[var(--ink-subtle)] bg-[#F6F5F4] rounded-md px-3 py-1.5 inline-block">
            ref: {error.digest}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={reset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066C4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0059A9] transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            {isIt ? "Riprova" : "Try again"}
          </button>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-[#EAE9E6] bg-white px-4 py-2.5 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] transition"
          >
            {isIt ? "Vai ai robot" : "Go to robots"}
          </Link>
        </div>
      </div>
    </div>
  );
}
