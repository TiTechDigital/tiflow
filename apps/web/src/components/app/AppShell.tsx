"use client";

import { Dialog } from "@/components/app/Dialog";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertCircle,
  Bot,
  Building2,
  ExternalLink,
  FileText,
  Link2,
  LogOut,
  Settings,
  User,
  X,
} from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { useApp } from "@/lib/app-store";
import Loading from "@/app/loading";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { ready, state, setLocale, toasts, dismissToast } = useApp();
  const [accountSheetOpen, setAccountSheetOpen] = useState(false);

  const isIt = state.locale === "it";
  const activeAccount =
    DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId) ?? DEMO_ACCOUNTS[0];
  const pendingRepairs = state.robots.reduce(
    (sum, r) => sum + r.repairNotes.filter((n) => !n.applied).length,
    0
  );
  const pendingConns = state.connections.filter(
    (c) => c.status !== "connected" || !c.mandateAccepted
  ).length;
  const attentionCount = pendingRepairs + pendingConns;

  const navItems = [
    {
      href: "/dashboard",
      label: isIt ? "Robot" : "Robots",
      icon: Bot,
      active: pathname === "/dashboard" || pathname.startsWith("/robots/"),
      mobile: true,
    },
    {
      href: "/documents",
      label: isIt ? "Documenti" : "Documents",
      icon: FileText,
      active: pathname === "/documents",
      mobile: true,
    },
    {
      href: "/attention",
      label: isIt ? "Attenzione" : "Attention",
      icon: AlertCircle,
      badge: attentionCount > 0 ? attentionCount : undefined,
      active: pathname === "/attention",
      mobile: true,
    },
    {
      href: "/activity",
      label: isIt ? "Attività" : "Activity",
      icon: Activity,
      active: pathname === "/activity",
      mobile: false,
    },
    {
      href: "/connections",
      label: isIt ? "Connessioni" : "Connections",
      icon: Link2,
      active: pathname === "/connections",
      mobile: true,
    },
    // Only firms manage other companies.
    ...(state.activeAccountId === "studio" ? [{
      href: "/clients",
      label: isIt ? "Clienti" : "Clients",
      icon: Building2,
      active: pathname === "/clients",
      mobile: false,
    }] : []),
    {
      href: "/settings",
      label: isIt ? "Impostazioni" : "Settings",
      icon: Settings,
      active: pathname === "/settings",
      mobile: true,
    },
  ];
  const mobileNavItems = navItems.filter((item) => item.mobile);

  return (
    <div className="workspace min-h-screen bg-white text-[#191918] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col justify-between border-r border-[#EAE9E6] bg-[#F6F5F4] sticky top-0 h-screen p-4">
        <div>
          <Link href="/dashboard" className="flex items-center gap-2.5 px-2 pb-5">
            <TiflowLogo className="h-6 w-6" />
            <div className="leading-tight min-w-0">
              <span className="block text-base font-bold tracking-[-0.02em] text-[#191918]">
                Tiflow
              </span>
              <span className="block text-xs font-medium text-[var(--ink-subtle)] truncate">
                {ready ? state.settings.companyName : "\u00A0"}
              </span>
            </div>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-[6px] px-2.5 py-2 text-sm font-medium transition ${
                    item.active
                      ? "bg-white text-[#191918] shadow-xs"
                      : "text-[#615D59] hover:bg-[#ECEBE8] hover:text-[#191918]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${
                        item.active ? "text-[#0066C4]" : "text-[var(--ink-subtle)]"
                      }`}
                    />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-[#FDF2F0] px-1.5 py-0.5 text-xs font-bold text-[#A83930] tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-[#E6E4DF] pt-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-caption font-medium text-[var(--ink-subtle)]">
              {isIt ? "Lingua" : "Language"}
            </span>
            <div className="inline-flex rounded-[5px] bg-[#EAE9E6] p-0.5 text-caption font-semibold">
              <button
                type="button"
                aria-pressed={state.locale === "it"}
                onClick={() => setLocale("it")}
                className={`rounded-[3px] px-2 py-0.5 cursor-pointer transition ${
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
                className={`rounded-[3px] px-2 py-0.5 cursor-pointer transition ${
                  state.locale === "en"
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <Link
            href="/profile"
            className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-caption font-medium text-[#615D59] hover:bg-[#ECEBE8] hover:text-[#191918] transition"
          >
            <span className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 text-[var(--ink-subtle)]" />
              {isIt ? "Profilo" : "Profile"}
            </span>
          </Link>

          <Link
            href="/"
            className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-caption font-medium text-[#615D59] hover:bg-[#ECEBE8] hover:text-[#191918] transition"
          >
            <span>{isIt ? "Sito pubblico" : "Website"}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-subtle)]" />
          </Link>

          <Link
            href="/login"
            className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E4DF] bg-white p-2.5 hover:border-[#CFCBC4] transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#191918] text-xs font-bold text-white">
                {ready && activeAccount.initials}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-caption font-semibold text-[#191918] truncate">
                  {ready ? activeAccount.name : "\u00A0"}
                </p>
                <p className="text-xs text-[var(--ink-subtle)] truncate">
                  {isIt ? "Cambia ambiente" : "Switch workspace"}
                </p>
              </div>
            </div>
            <LogOut className="h-3.5 w-3.5 shrink-0 text-[var(--ink-subtle)]" />
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Mobile Top Header (NO empty hamburger drawer!) */}
        <header className="lg:hidden shrink-0 flex items-center justify-between border-b border-[#EAE9E6] bg-white/95 backdrop-blur-md px-4 h-14">
          <Link href="/dashboard" className="flex items-center gap-2 min-w-0">
            <TiflowLogo className="h-5 w-5 shrink-0" />
            <span className="text-base font-bold tracking-[-0.02em] text-[#191918]">
              Tiflow
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAccountSheetOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#191918] text-caption font-bold text-white active:scale-95 transition"
              aria-label="Account"
            >
              {ready && activeAccount.initials}
            </button>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-5 pb-24 sm:px-8 sm:pt-9 lg:pb-10">
          {ready ? children : <Loading />}
        </main>

        {/* Native iOS-style Mobile Bottom Tab Bar */}
        <nav
          className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#EAE9E6] bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
          aria-label={isIt ? "Navigazione" : "Navigation"}
        >
          <div className="grid grid-cols-5 h-16">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 text-xs font-semibold transition ${
                    item.active ? "text-[#0066C4]" : "text-[#615D59]"
                  }`}
                >
                  <span className="relative">
                    <Icon className="h-5 w-5" strokeWidth={item.active ? 2.2 : 1.8} />
                    {item.badge !== undefined && (
                      <span className="absolute -top-1 -right-1.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#C4554D] px-1 text-[9px] font-bold text-white tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <span className="truncate max-w-[72px]">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Compact Mobile Account Action Sheet */}
      {accountSheetOpen && (
        <Dialog label="Account" sheet onDismiss={() => setAccountSheetOpen(false)}>
          <div
            className="w-full rounded-t-2xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F0EE] pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#191918] text-caption font-bold text-white">
                  {activeAccount.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-ui font-bold text-[#191918] truncate">
                    {activeAccount.name}
                  </p>
                  <p className="text-caption text-[#615D59] truncate">
                    {state.settings.companyName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAccountSheetOpen(false)}
                className="rounded-md p-1.5 text-[#615D59] hover:bg-[#F6F5F4]"
                aria-label={isIt ? "Chiudi" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#615D59]">
                {isIt ? "Lingua interfaccia" : "Interface language"}
              </span>
              <div className="inline-flex rounded-md bg-[#F6F5F4] p-0.5 text-caption font-semibold">
                <button
                  type="button"
                  aria-pressed={state.locale === "it"}
                  onClick={() => setLocale("it")}
                  className={`rounded-[4px] px-3 py-1 cursor-pointer ${
                    state.locale === "it" ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"
                  }`}
                >
                  IT
                </button>
                <button
                  type="button"
                  aria-pressed={state.locale === "en"}
                  onClick={() => setLocale("en")}
                  className={`rounded-[4px] px-3 py-1 cursor-pointer ${
                    state.locale === "en" ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href={state.activeAccountId === "studio" ? "/clients" : "/activity"}
                onClick={() => setAccountSheetOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] py-2.5 text-sm font-semibold text-[#191918]"
              >
                {state.activeAccountId === "studio" ? <Building2 className="h-3.5 w-3.5" /> : <Activity className="h-3.5 w-3.5" />}
                {state.activeAccountId === "studio" ? (isIt ? "Clienti" : "Clients") : (isIt ? "Attività" : "Activity")}
              </Link>
              <Link
                href="/profile"
                onClick={() => setAccountSheetOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] py-2.5 text-sm font-semibold text-[#191918]"
              >
                <User className="h-3.5 w-3.5" />
                {isIt ? "Profilo" : "Profile"}
              </Link>
              <Link
                href="/"
                onClick={() => setAccountSheetOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] py-2.5 text-sm font-semibold text-[#191918]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {isIt ? "Sito" : "Landing"}
              </Link>
              <Link
                href="/login"
                onClick={() => setAccountSheetOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#191918] py-2.5 text-sm font-semibold text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                {isIt ? "Cambia ambiente" : "Switch workspace"}
              </Link>
            </div>
          </div>
        </Dialog>
      )}

      {/* Live Toast Notifications */}
      {toasts.length > 0 && (
        <div role="status" className="fixed bottom-20 lg:bottom-5 left-4 right-4 lg:left-auto lg:right-5 z-50 flex flex-col gap-2 lg:max-w-sm">
          {toasts.map((toast) => (
            <button type="button"
              key={toast.id}
              onClick={() => dismissToast(toast.id)}
              className={`cursor-pointer rounded-lg border px-4 py-3 text-sm font-medium shadow-md transition ${
                toast.tone === "warn"
                  ? "border-[#F5D0C9] bg-[#FDF2F0] text-[#9C2F27]"
                  : toast.tone === "success"
                    ? "border-[#C2E3DC] bg-[#E6F4F1] text-[#086759]"
                    : "border-[#E5E4E0] bg-white text-[#191918]"
              }`}
            >
              {toast.message}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
