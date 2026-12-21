"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { useApp } from "@/lib/app-store";

export default function LoginPage() {
  const router = useRouter();
  const { state, setLocale } = useApp();
  const isIt = state.locale === "it";

  const [email, setEmail] = useState("marco.conti@caseificiopiemonte.it");
  const [password, setPassword] = useState("••••••••••••");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 350);
  };

  return (
    <div className="min-h-screen bg-white text-[#191918] flex flex-col">
      <header className="flex h-16 items-center justify-between px-5 sm:px-8 border-b border-[#F1F0EE]">
        <Link href="/" className="flex items-center gap-2">
          <TiflowLogo className="h-6 w-6" />
          <span className="text-[16px] font-bold tracking-[-0.02em]">Tiflow</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-[6px] bg-[#F6F5F4] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setLocale("it")}
              className={`rounded-[4px] px-2 py-1 cursor-pointer transition ${
                state.locale === "it" ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-[4px] px-2 py-1 cursor-pointer transition ${
                state.locale === "en" ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"
              }`}
            >
              EN
            </button>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#615D59] hover:text-[#191918]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isIt ? "Torna al sito" : "Back to site"}
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center">
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#191918]">
              {isIt ? "Accedi a Tiflow" : "Sign in to Tiflow"}
            </h1>
            <p className="mt-2 text-[14px] text-[#615D59]">
              {isIt
                ? "Gestisci i tuoi robot GDO, le connessioni e le note di riparazione."
                : "Manage your GDO robots, portal connections, and repair notes."}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl bg-[#F6F5F4] p-6 space-y-4"
          >
            <div>
              <label className="block text-[12px] font-semibold text-[#191918] mb-1.5">
                {isIt ? "Email aziendale" : "Work email"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-[14px] text-[#191918] outline-none focus:border-[#0075DE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#191918] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-[14px] text-[#191918] outline-none focus:border-[#0075DE]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#0075DE] py-2.5 text-[14px] font-semibold text-white hover:bg-[#0061B8] disabled:opacity-60 transition cursor-pointer"
            >
              {submitting
                ? isIt
                  ? "Accesso in corso…"
                  : "Signing in…"
                : isIt
                  ? "Accedi alla dashboard"
                  : "Sign in to dashboard"}
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-[#615D59]">
              <Lock className="h-3 w-3" />
              <span>
                {isIt
                  ? "Preview locale: nessun backend richiesto"
                  : "Local preview: no backend required"}
              </span>
            </div>
          </form>

          <p className="mt-6 text-center text-[12px] text-[#918C86]">
            TiTech Digital · Corso Risorgimento, 8 · Novara
          </p>
        </div>
      </main>
    </div>
  );
}
