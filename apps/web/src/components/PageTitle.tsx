"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/app-store";

const TITLES: Record<string, [it: string, en: string]> = {
  "/": ["Robot che si riparano per i portali GDO", "Self-repairing robots for retail portals"],
  "/login": ["Demo", "Demo"],
  "/dashboard": ["Robot", "Robots"],
  "/robots/new": ["Nuovo robot", "New robot"],
  "/documents": ["Documenti", "Documents"],
  "/attention": ["Richiede attenzione", "Needs attention"],
  "/activity": ["Attività", "Activity"],
  "/connections": ["Connessioni", "Connections"],
  "/clients": ["Clienti", "Clients"],
  "/settings": ["Impostazioni", "Settings"],
  "/profile": ["Profilo", "Profile"],
  "/privacy": ["Privacy", "Privacy"],
  "/terms": ["Termini di servizio", "Terms of service"],
};

/** React hoists <title>; the language lives in the browser, so the tab title has to follow it from here. */
export function PageTitle() {
  const pathname = usePathname();
  const { state } = useApp();
  const robot = state.robots.find((r) => pathname === `/robots/${r.id}`);
  const title = robot?.name ?? TITLES[pathname]?.[state.locale === "it" ? 0 : 1];
  return <title>{title ? `${title} · Tiflow` : "Tiflow"}</title>;
}
