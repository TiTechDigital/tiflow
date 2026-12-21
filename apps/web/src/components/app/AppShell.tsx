"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bell,
  Bot,
  ExternalLink,
  Link2,
  LogOut,
  Menu,
  Plus,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import { TiflowLogo } from "@/components/TiflowLogo";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { useApp } from "@/lib/app-store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, setLocale, toasts, dismissToast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isIt = state.locale === "it";
  const activeAccount =
    DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId) ?? DEMO_ACCOUNTS[0];
  const attentionCount = state.robots.filter(
    (r) => r.status === "needs_attention"
  ).length;
  const pending2fa = state.connections.filter(
    (c) => c.status === "needs_2fa"
  ).length;

  const navItems = [
    {
      href: "/dashboard",
      label: isIt ? "Panoramica & Robot" : "Overview & Robots",
      icon: Bot,
      badge: attentionCount > 0 ? attentionCount : undefined,
      active: pathname === "/dashboard" || pathname.startsWith("/robots/"),
    },
    {
      href: "/activity",
      label: isIt ? "Attività & Audit" : "Activity & Audit",
      icon: Activity,
      active: pathname === "/activity",
    },
    {
      href: "/connections",
      label: isIt ? "Connessioni portali" : "Portal connections",
      icon: Link2,
      badge: pending2fa > 0 ? pending2fa : undefined,
      badgeTone: "amber" as const,
      active: pathname === "/connections",
    },
    {
      href: "/settings",
      label: isIt ? "Impostazioni" : "Settings",
      icon: Settings,
      active: pathname === "/settings",
    },
  ];

  const pageLabel =
    pathname === "/dashboard"
      ? isIt
        ? "Panoramica flotta"
        : "Fleet overview"
      : pathname.startsWith("/robots/new")
        ? isIt
          ? "Nuovo robot"
          : "New robot"
        : pathname.startsWith("/robots/")
          ? isIt
            ? "Dettaglio robot"
            : "Robot detail"
          : pathname === "/activity"
            ? isIt
              ? "Attività & audit log"
              : "Activity & audit log"
            : pathname === "/connections"
              ? isIt
                ? "Connessioni portali"
                : "Portal connections"
              : isIt
                ? "Impostazioni workspace"
                : "Workspace settings";

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 pb-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <TiflowLogo className="h-7 w-7" />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-[16px] font-bold tracking-[-0.025em] text-[#101923]">
                  Tiflow
                </span>
                <span className="rounded bg-[#EEF2FF] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#315CDB]">
                  Cloud
                </span>
              </div>
              <span className="block text-[11px] font-medium text-[#52606B] truncate max-w-[140px]">
                {state.settings.companyName}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-md p-1 text-[#52606B] hover:bg-[#E9EDF0]"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Link
          href="/robots/new"
          onClick={() => setMobileOpen(false)}
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#315CDB] to-[#244BC2] px-3 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(49,92,219,0.65)] transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          {isIt ? "Nuovo robot" : "New robot"}
        </Link>

        <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#8292A1]">
          {isIt ? "Workspace" : "Workspace"}
        </p>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${
                  item.active
                    ? "bg-[#EEF2FF] text-[#315CDB] shadow-[inset_0_0_0_1px_#D6E0FF]"
                    : "text-[#52606B] hover:bg-[#F1F5F9] hover:text-[#101923]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 transition ${
                      item.active
                        ? "text-[#315CDB]"
                        : "text-[#8292A1] group-hover:text-[#101923]"
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      item.badgeTone === "amber"
                        ? "bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]"
                        : "bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Live EU Engine Status Card */}
        <div className="mt-6 rounded-xl border border-[#E9EDF0] bg-[#F7F9FC] p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#101923]">
              <span className="h-2 w-2 rounded-full bg-[#066F68] animate-pulse" />
              {isIt ? "Cluster UE attivo" : "EU cluster live"}
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-[#066F68]" />
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-[#52606B]">
            {isIt
              ? "Playwright + cifratura AES-256 · Regione Milano / Francoforte"
              : "Playwright + AES-256 · EU region online"}
          </p>
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E9EDF0] pt-4">
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] font-semibold text-[#8292A1]">
            {isIt ? "Lingua" : "Language"}
          </span>
          <div className="inline-flex rounded-lg border border-[#E9EDF0] bg-[#F7F9FC] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setLocale("it")}
              className={`rounded-md px-2 py-0.5 cursor-pointer transition ${
                state.locale === "it"
                  ? "bg-white text-[#315CDB] shadow-xs"
                  : "text-[#52606B]"
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-md px-2 py-0.5 cursor-pointer transition ${
                state.locale === "en"
                  ? "bg-white text-[#315CDB] shadow-xs"
                  : "text-[#52606B]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-[#52606B] hover:bg-[#F1F5F9] hover:text-[#101923] transition"
        >
          <span>{isIt ? "Sito pubblico" : "Public landing"}</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#8292A1]" />
        </Link>

        {/* Signed-in demo account card */}
        <Link
          href="/login"
          className="flex items-center justify-between gap-2 rounded-xl border border-[#E9EDF0] bg-white p-2.5 shadow-[0_1px_2px_rgba(16,25,35,0.04)] hover:border-[#315CDB]/40 transition"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#315CDB] to-[#066F68] text-[11px] font-bold text-white">
              {activeAccount.initials}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-bold text-[#101923] truncate">
                {activeAccount.name}
              </p>
              <p className="text-[10px] text-[#52606B] truncate">
                {activeAccount.email}
              </p>
            </div>
          </div>
          <LogOut className="h-3.5 w-3.5 shrink-0 text-[#8292A1]" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#101923] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#E9EDF0] bg-white sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#101923]/35 backdrop-blur-[1px]"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-68 h-full bg-white border-r border-[#E9EDF0] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Utility Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E9EDF0] bg-white/95 backdrop-blur-md px-4 lg:px-8 h-14">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg p-1.5 text-[#52606B] hover:bg-[#F1F5F9]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-[13px]">
              <span className="hidden sm:inline text-[#8292A1] font-medium">
                {state.settings.companyName}
              </span>
              <span className="hidden sm:inline text-[#CBD5E1]">/</span>
              <span className="font-bold text-[#101923]">{pageLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/activity"
              className="relative rounded-lg border border-[#E9EDF0] bg-white p-2 text-[#52606B] hover:border-[#315CDB]/40 hover:text-[#315CDB] transition"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {(attentionCount > 0 || pending2fa > 0) && (
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#DC2626] ring-2 ring-white" />
              )}
            </Link>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C3E5E1] bg-[#E6F4F2] px-3 py-1 text-[11px] font-semibold text-[#066F68]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#066F68]" />
              {isIt ? "by TiTech Digital" : "by TiTech Digital"}
            </span>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-[1220px] px-4 py-6 sm:px-8 sm:py-8">
          {children}
        </main>
      </div>

      {/* Live Toast Notifications */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              onClick={() => dismissToast(toast.id)}
              className={`cursor-pointer rounded-xl border px-4 py-3 text-[13px] font-semibold shadow-lg transition ${
                toast.tone === "warn"
                  ? "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]"
                  : toast.tone === "success"
                    ? "border-[#C3E5E1] bg-[#E6F4F2] text-[#066F68]"
                    : "border-[#C7D2FE] bg-[#EEF2FF] text-[#315CDB]"
              }`}
            >
              {toast.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
