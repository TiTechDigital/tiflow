"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { Dialog } from "@/components/app/Dialog";
import { DEFAULT_STUDIO_CLIENTS, useApp } from "@/lib/app-store";
import { ClientRecord } from "@/lib/app-types";

export default function ClientsPage() {
  const { state, addClient, updateClient, removeClient } = useApp();
  const isIt = state.locale === "it";

  const clients: ClientRecord[] =
    state.clients ??
    (state.activeAccountId === "studio"
      ? DEFAULT_STUDIO_CLIENTS
      : [
          {
            id: "cli-self",
            name: state.settings.companyName,
            vat: "IT02148930031",
            contactEmail: state.settings.notificationEmail,
            city: "Novara (NO)",
          },
        ]);

  const [editing, setEditing] = useState<ClientRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [vat, setVat] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  function confirmRemove(client: ClientRecord) {
    if (window.confirm(isIt ? `Eliminare ${client.name}?` : `Delete ${client.name}?`)) removeClient(client.id);
  }

  function openCreate() {
    setEditing(null);
    setName("");
    setVat("");
    setContactEmail("");
    setCity("");
    setNotes("");
    setCreating(true);
  }

  function openEdit(client: ClientRecord) {
    setCreating(false);
    setEditing(client);
    setName(client.name);
    setVat(client.vat);
    setContactEmail(client.contactEmail);
    setCity(client.city);
    setNotes(client.notes ?? "");
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const payload = {
      name: name.trim(),
      vat: vat.trim() || "—",
      contactEmail: contactEmail.trim() || "—",
      city: city.trim() || "—",
      notes: notes.trim() || undefined,
    };
    if (editing) {
      updateClient(editing.id, payload);
      setEditing(null);
    } else {
      addClient(payload);
      setCreating(false);
    }
  }

  function countForClient(clientName: string) {
    const conns = state.connections.filter(
      (c) => (c.clientName ?? state.settings.companyName) === clientName
    );
    const connIds = new Set(conns.map((c) => c.id));
    const robots = state.robots.filter((r) => connIds.has(r.portalConnectionId));
    return { portals: conns.length, robots: robots.length };
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="page-title">
              {isIt ? "Clienti" : "Clients"}
            </h1>
            <p className="mt-1 text-sm text-[#615D59]">
              {isIt
                ? "Le aziende che segui, con i portali e i robot di ognuna."
                : "The companies you manage, with their portals and robots."}
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 self-start rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {isIt ? "Nuovo cliente" : "New client"}
          </button>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {clients.map((c) => {
            const counts = countForClient(c.name);
            return (
              <div
                key={c.id}
                className="rounded-xl border border-[#EAE9E6] bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#191918] truncate">{c.name}</p>
                    <p className="text-xs font-mono text-[var(--ink-subtle)]">{c.vat}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      className="rounded-md p-1.5 text-[#615D59] hover:bg-[#F6F5F4]"
                      aria-label={isIt ? "Modifica" : "Edit"}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {clients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => confirmRemove(c)}
                        className="rounded-md p-1.5 text-[var(--ink-subtle)] hover:bg-[#FDF2F0] hover:text-[#A83930]"
                        aria-label={isIt ? "Elimina" : "Delete"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="text-xs text-[#615D59] space-y-1">
                  <p>{c.contactEmail}</p>
                  <p>{c.city}</p>
                </div>
                <div className="flex items-center gap-3 pt-2 border-t border-[#F1F0EE] text-xs font-medium text-[#191918]">
                  <span>
                    {counts.portals} {isIt ? (counts.portals === 1 ? "portale" : "portali") : counts.portals === 1 ? "portal" : "portals"}
                  </span>
                  <span>·</span>
                  <span>
                    {counts.robots} {isIt || counts.robots === 1 ? "robot" : "robots"}
                  </span>
                  <Link
                    href="/dashboard"
                    className="ml-auto text-[#0066C4] font-semibold hover:underline"
                  >
                    {isIt ? "Vedi robot" : "View robots"}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-xl border border-[#EAE9E6] bg-white overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EAE9E6] bg-[#FAF9F7] text-xs font-semibold text-[#615D59]">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">{isIt ? "Azienda" : "Company"}</th>
                <th className="px-4 py-3 whitespace-nowrap">{isIt ? "P. IVA" : "VAT"}</th>
                <th className="px-4 py-3 whitespace-nowrap">{isIt ? "Referente" : "Contact"}</th>
                <th className="px-4 py-3 whitespace-nowrap">{isIt ? "Sede" : "City"}</th>
                <th className="px-4 py-3 whitespace-nowrap text-right">{isIt ? "Portali" : "Portals"}</th>
                <th className="px-4 py-3 whitespace-nowrap text-right">{isIt ? "Robot" : "Robots"}</th>
                <th className="px-4 py-3 whitespace-nowrap text-right">{isIt ? "Azioni" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F0EE]">
              {clients.map((c) => {
                const counts = countForClient(c.name);
                return (
                  <tr key={c.id} className="hover:bg-[#FAF9F7]">
                    <td className="px-4 py-3.5 font-medium text-[#191918]">
                      {c.name}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#615D59] whitespace-nowrap">
                      {c.vat}
                    </td>
                    <td className="px-4 py-3.5 text-[#615D59]">{c.contactEmail}</td>
                    <td className="px-4 py-3.5 text-[#615D59] whitespace-nowrap">{c.city}</td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-[#191918]">
                      {counts.portals}
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-[#191918]">
                      {counts.robots}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(c)}
                          className="rounded-md px-2 py-1 text-xs font-medium text-[#615D59] hover:bg-[#EAE9E6] hover:text-[#191918] cursor-pointer"
                        >
                          {isIt ? "Modifica" : "Edit"}
                        </button>
                        {clients.length > 1 && (
                          <button
                            type="button"
                            onClick={() => confirmRemove(c)}
                            className="rounded-md p-1 text-[var(--ink-subtle)] hover:bg-[#FDF2F0] hover:text-[#A83930] cursor-pointer"
                            aria-label={isIt ? "Elimina" : "Delete"}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {(creating || editing) && (
        <Dialog
          label={editing ? (isIt ? "Modifica cliente" : "Edit client") : isIt ? "Nuovo cliente" : "New client"}
          onDismiss={() => {
            setCreating(false);
            setEditing(null);
          }}
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-xl border border-[#EAE9E6] bg-white p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#191918]">
                {editing ? (isIt ? "Modifica cliente" : "Edit client") : isIt ? "Nuovo cliente" : "New client"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(null);
                }}
                className="rounded-md p-1 text-[#615D59] hover:bg-[#F6F5F4] cursor-pointer"
                aria-label={isIt ? "Chiudi" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#615D59]">
                  {isIt ? "Ragione sociale" : "Company name"}
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#615D59]">
                  {isIt ? "Partita IVA" : "VAT number"}
                </span>
                <input
                  value={vat}
                  onChange={(e) => setVat(e.target.value)}
                  placeholder="IT00000000000"
                  className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm font-mono text-[#191918] focus:border-[#0066C4] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#615D59]">
                  {isIt ? "Email referente" : "Contact email"}
                </span>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#615D59]">
                  {isIt ? "Città" : "City"}
                </span>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Novara (NO)"
                  className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#615D59]">
                  {isIt ? "Note operative" : "Notes"}
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#EAE9E6] px-3 py-2 text-sm text-[#191918] focus:border-[#0066C4] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(null);
                }}
                className="rounded-lg border border-[#EAE9E6] px-4 py-2 text-sm font-medium text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
              >
                {isIt ? "Annulla" : "Cancel"}
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0059A9] cursor-pointer"
              >
                {isIt ? "Salva" : "Save"}
              </button>
            </div>
          </form>
        </Dialog>
      )}
    </AppShell>
  );
}
