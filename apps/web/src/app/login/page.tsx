"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { useApp } from "@/lib/app-store";

function companyInitials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function LoginPage() {
  const router = useRouter();
  const { state, setLocale, switchAccount } = useApp();
  const isIt = state.locale === "it";

  return (
    <div className="min-h-screen bg-white text-[#191918] flex flex-col">
      <header className="flex h-16 items-center justify-between px-5 sm:px-8 border-b border-[#F1F0EE]">
        <Link href="/" className="flex items-center gap-2">
          <TiflowLogo className="h-6 w-6" />
          <span className="text-base font-bold tracking-[-0.02em]">Tiflow</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-[6px] bg-[#F6F5F4] p-0.5 text-caption font-semibold">
            <button
              type="button"
              aria-pressed={state.locale === "it"}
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
              aria-pressed={state.locale === "en"}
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
            className="inline-flex items-center gap-1 text-sm font-medium text-[#615D59] hover:text-[#191918]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isIt ? "Torna al sito" : "Back to site"}
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-lg">
          <h1 className="text-3xl font-bold tracking-tight">
            {isIt ? "Esplora Tiflow" : "Explore Tiflow"}
          </h1>
          <p className="mt-2 text-base text-[#615D59]">
            {isIt ? "Scegli un ambiente per la demo." : "Choose a demo workspace."}
          </p>
          <div className="my-8 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                type="button"
                key={account.id}
                onClick={() => {
                  if (state.activeAccountId !== account.id) switchAccount(account.id);
                  router.push("/dashboard");
                }}
                className="group flex w-full items-center gap-4 py-6 px-2 text-left transition-colors hover:bg-[#F6F5F4]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#EBF5FE] text-sm font-bold text-[#0061B8]">
                  {companyInitials(account.companyName)}
                </span>
                <span className="flex-1">
                  <strong className="block">{account.companyName}</strong>
                  <span className="mt-1 block text-sm text-[#615D59]">
                    {account.id === "pmi"
                      ? isIt ? "Azienda alimentare · 5 portali GDO" : "Food producer · 5 retail portals"
                      : isIt ? "Studio commerciale · 3 clienti" : "Accounting firm · 3 clients"}
                  </span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-[#0061B8] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </button>
            ))}
          </div>
          <p className="text-sm text-[#615D59]">
            {isIt ? "La demo usa dati di esempio. Le modifiche restano in questo browser, separate per ambiente." : "The demo uses sample data. Each workspace saves its changes separately in this browser."}
          </p>
        </div>
      </main>
    </div>
  );
}
