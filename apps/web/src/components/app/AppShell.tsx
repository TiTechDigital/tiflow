"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  ExternalLink,
  Link2,
  LogOut,
  Menu,
  Plus,
  Settings,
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

  const navItems = [
    {
      href: "/dashboard",
      label: isIt ? "Robot" : "Robots",
      icon: Bot,
      badge: attentionCount > 0 ? attentionCount : undefined,
      active: pathname === "/dashboard" || pathname.startsWith("/robots/"),
    },
    {
      href: "/activity",
      label: isIt ? "Attività" : "Activity",
      icon: Activity,
      active: pathname === "/activity",
    },
    {
      href: "/connections",
      label: isIt ? "Connessioni" : "Connections",
      icon: Link2,
      active: pathname === "/connections",
    },
    {
      href: "/settings",
      label: isIt ? "Impostazioni" : "Settings",
      icon: Settings,
      active: pathname === "/settings",
    },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 pb-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <TiflowLogo className="h-6 w-6" />
            <div className="leading-tight">
              <span className="block text-[15px] font-bold tracking-[-0.02em] text-[#191918]">
                Tiflow
              </span>
              <span className="block text-[10px] font-medium text-[#918C86] truncate max-w-[140px]">
                {state.settings.companyName}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-md p-1 text-[#615D59] hover:bg-[#EAE9E6]"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Link
          href="/robots/new"
          onClick={() => setMobileOpen(false)}
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#0075DE] px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-[#0061B8]"
        >
          <Plus className="h-4 w-4" />
          {isIt ? "Nuovo robot" : "New robot"}
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-[6px] px-2.5 py-2 text-[13px] font-medium transition ${
                  item.active
                    ? "bg-white text-[#191918] shadow-xs"
                    : "text-[#615D59] hover:bg-[#ECEBE8] hover:text-[#191918]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${
                      item.active ? "text-[#0075DE]" : "text-[#918C86]"
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-[#FDF2F0] px-1.5 py-0.5 text-[10px] font-bold text-[#C4554D] tabular-nums">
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
          <span className="text-[11px] font-medium text-[#918C86]">
            {isIt ? "Lingua" : "Language"}
          </span>
          <div className="inline-flex rounded-[5px] bg-[#EAE9E6] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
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
          href="/"
          className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-[12px] font-medium text-[#615D59] hover:bg-[#ECEBE8] hover:text-[#191918] transition"
        >
          <span>{isIt ? "Sito pubblico" : "Public landing"}</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#918C86]" />
        </Link>

        {/* Signed-in demo account card */}
        <Link
          href="/login"
          className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E4DF] bg-white p-2.5 hover:border-[#CFCBC4] transition"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#191918] text-[10px] font-bold text-white">
              {activeAccount.initials}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-[#191918] truncate">
                {activeAccount.name}
              </p>
              <p className="text-[10px] text-[#918C86] truncate">
                {activeAccount.email}
              </p>
            </div>
          </div>
          <LogOut className="h-3.5 w-3.5 shrink-0 text-[#918C86]" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-[#191918] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 border-r border-[#EAE9E6] bg-[#F6F5F4] sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/30 backdrop-blur-[1px]"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-64 h-full bg-[#F6F5F4] border-r border-[#EAE9E6] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile top header */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-[#EAE9E6] bg-white/95 backdrop-blur-sm px-4 h-14">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-md p-1.5 text-[#615D59] hover:bg-[#F6F5F4]"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <TiflowLogo className="h-5 w-5" />
            <span className="text-[15px] font-bold">Tiflow</span>
          </Link>
          <Link
            href="/robots/new"
            className="rounded-md bg-[#0075DE] p-1.5 text-white"
            aria-label="New robot"
          >
            <Plus className="h-4 w-4" />
          </Link>
        </div>

        <main className="flex-1 mx-auto w-full max-w-6xl px-5 py-7 sm:px-8 sm:py-9">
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
              className={`cursor-pointer rounded-lg border px-4 py-3 text-[13px] font-medium shadow-md transition ${
                toast.tone === "warn"
                  ? "border-[#F5D0C9] bg-[#FDF2F0] text-[#9C2F27]"
                  : toast.tone === "success"
                    ? "border-[#C2E3DC] bg-[#E6F4F1] text-[#0F7B6C]"
                    : "border-[#E5E4E0] bg-white text-[#191918]"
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
