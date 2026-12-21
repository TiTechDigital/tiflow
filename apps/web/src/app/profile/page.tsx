"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Laptop, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { useApp } from "@/lib/app-store";

export default function ProfilePage() {
  const { state, setLocale, updateUserProfile, notify } = useApp();
  const isIt = state.locale === "it";
  const activeAccount =
    DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId) ?? DEMO_ACCOUNTS[0];

  const [name, setName] = useState(state.userProfile?.name ?? activeAccount.name);
  const [email, setEmail] = useState(state.userProfile?.email ?? activeAccount.email);
  const [phone, setPhone] = useState(state.userProfile?.phone ?? "+39 340 0000000");
  const [timezone, setTimezone] = useState(state.userProfile?.timezone ?? "Europe/Rome");
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");

  function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    updateUserProfile({ name, email, phone, timezone });
  }

  function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPwd || newPwd.length < 8) {
      notify(
        isIt
          ? "Inserisci la password attuale e una nuova password di almeno 8 caratteri."
          : "Enter your current password and a new password (min 8 characters).",
        "warn"
      );
      return;
    }
    setCurrentPwd("");
    setNewPwd("");
    notify(
      isIt ? "Password aggiornata (demo locale)" : "Password updated (local demo)",
      "success"
    );
  }

  return (
    <AppShell>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#191918]">
            {isIt ? "Profilo personale" : "Personal profile"}
          </h1>
          <p className="mt-1 text-sm text-[#615D59]">
            {isIt
              ? "Gestisci i tuoi dati, la lingua di default e le sessioni attive."
              : "Manage your details, default language, and active sessions."}
          </p>
        </div>

        <form
          onSubmit={handleProfileSave}
          className="rounded-xl border border-[#EAE9E6] bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-[#F1F0EE]">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#191918] text-sm font-bold text-white">
              {activeAccount.initials}
            </span>
            <div>
              <p className="font-semibold text-[#191918]">{name}</p>
              <p className="text-xs text-[var(--ink-subtle)]">{state.settings.companyName}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Nome completo" : "Full name"}
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Telefono (avvisi 2FA)" : "Phone (2FA alerts)"}
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Fuso orario" : "Timezone"}
              </span>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] bg-white px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              >
                <option value="Europe/Rome">Europe/Rome (CET)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
                <option value="UTC">UTC</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-xs text-[#615D59]">
              <span>{isIt ? "Lingua:" : "Language:"}</span>
              <div className="inline-flex rounded-[5px] bg-[#F1F0EE] p-0.5 font-semibold">
                <button
                  type="button"
                  onClick={() => setLocale("it")}
                  className={`rounded-[3px] px-2 py-0.5 cursor-pointer ${isIt ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"}`}
                >
                  IT
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`rounded-[3px] px-2 py-0.5 cursor-pointer ${!isIt ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"}`}
                >
                  EN
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
            >
              <Check className="h-4 w-4" />
              {isIt ? "Salva profilo" : "Save profile"}
            </button>
          </div>
        </form>

        <form
          onSubmit={handlePasswordSave}
          className="rounded-xl border border-[#EAE9E6] bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#0066C4]" />
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "Sicurezza password" : "Password security"}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Password attuale" : "Current password"}
              </span>
              <input
                type="password"
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#615D59]">
                {isIt ? "Nuova password" : "New password"}
              </span>
              <input
                type="password"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg border border-[#EAE9E6] bg-white px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
            >
              {isIt ? "Aggiorna password" : "Update password"}
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-[#EAE9E6] bg-white p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Laptop className="h-4 w-4 text-[var(--ink-subtle)]" />
            <h2 className="text-base font-bold text-[#191918]">
              {isIt ? "Sessione attiva" : "Active session"}
            </h2>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <div>
              <p className="font-medium text-[#191918]">
                {isIt ? "Browser corrente · Demo locale" : "Current browser · Local demo"}
              </p>
              <p className="text-xs text-[var(--ink-subtle)]">
                {isIt ? "Stato salvato nel browser (localStorage)" : "State stored in browser (localStorage)"}
              </p>
            </div>
            <Link
              href="/login"
              className="rounded-lg border border-[#EAE9E6] px-3 py-1.5 text-xs font-semibold text-[#191918] hover:bg-[#F6F5F4]"
            >
              {isIt ? "Cambia account" : "Switch account"}
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
