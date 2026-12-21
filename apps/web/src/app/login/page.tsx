"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { useApp } from "@/lib/app-store";

export default function LoginPage() {
  const router = useRouter();
  const { state, setLocale, switchAccount } = useApp();
  const isIt = state.locale === "it";

  const [selectedId, setSelectedId] = useState<"pmi" | "studio">(
    state.activeAccountId
  );
  const selected =
    DEMO_ACCOUNTS.find((a) => a.id === selectedId) ?? DEMO_ACCOUNTS[0];

  const [email, setEmail] = useState(selected.email);
  const [password, setPassword] = useState("demo-tiflow-2026");
  const [submitting, setSubmitting] = useState(false);

  const chooseAccount = (id: "pmi" | "studio") => {
    setSelectedId(id);
    const acc = DEMO_ACCOUNTS.find((a) => a.id === id);
    if (acc) setEmail(acc.email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    switchAccount(selectedId);
    setTimeout(() => {
      router.push("/dashboard");
    }, 250);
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
                state.locale === "it"
                  ? "bg-white text-[#191918] shadow-xs"
                  : "text-[#615D59]"
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-[4px] px-2 py-1 cursor-pointer transition ${
                state.locale === "en"
                  ? "bg-white text-[#191918] shadow-xs"
                  : "text-[#615D59]"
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
        <div className="w-full max-w-md">
          <div className="text-center">
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#191918]">
              {isIt ? "Accedi a Tiflow" : "Sign in to Tiflow"}
            </h1>
            <p className="mt-2 text-[14px] text-[#615D59]">
              {isIt
                ? "Scegli un account demo realistico con dati GDO pronti all'uso."
                : "Pick a realistic demo account pre-loaded with GDO supplier data."}
            </p>
          </div>

          {/* One-click realistic demo account selector */}
          <div className="mt-6 space-y-2.5">
            {DEMO_ACCOUNTS.map((acc) => {
              const active = selectedId === acc.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => chooseAccount(acc.id)}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition cursor-pointer ${
                    active
                      ? "border-[#0075DE] bg-[#EBF5FE]/40 ring-1 ring-[#0075DE]"
                      : "border-[#EAE9E6] bg-white hover:bg-[#FAF9F7]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#315CDB] to-[#066F68] text-[12px] font-bold text-white">
                      {acc.initials}
                    </span>
                    <div>
                      <p className="text-[14px] font-bold text-[#191918]">
                        {acc.companyName}
                      </p>
                      <p className="text-[12px] text-[#615D59]">
                        {acc.name} · <span className="font-mono text-[11px]">{acc.email}</span>
                      </p>
                      <p className="mt-1 text-[11px] text-[#918C86]">
                        {isIt ? acc.subtitleIt : acc.subtitleEn}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0075DE] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-5 rounded-2xl bg-[#F6F5F4] p-5 space-y-3.5"
          >
            <div>
              <label className="block text-[12px] font-semibold text-[#191918] mb-1">
                {isIt ? "Email aziendale" : "Work email"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-[13px] text-[#191918] outline-none focus:border-[#0075DE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#191918] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-[13px] text-[#191918] outline-none focus:border-[#0075DE]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#315CDB] to-[#244BC2] py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(49,92,219,0.65)] hover:brightness-105 disabled:opacity-60 transition cursor-pointer"
            >
              {submitting
                ? isIt
                  ? "Accesso in corso…"
                  : "Signing in…"
                : isIt
                  ? `Entra come ${selected.name}`
                  : `Sign in as ${selected.name}`}
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-[#615D59]">
              <Lock className="h-3 w-3" />
              <span>
                {isIt
                  ? "Account mockup precompilato · dati salvati nel browser"
                  : "Pre-filled mockup account · state saved in browser"}
              </span>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
