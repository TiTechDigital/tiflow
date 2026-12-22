"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, FolderSync, Mail, Plus, RotateCcw, Trash2, Webhook, X } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { DEMO_ACCOUNTS } from "@/lib/app-seed";
import { Dialog } from "@/components/app/Dialog";
import { DEFAULT_NOTIFY_RULES, DEFAULT_STUDIO_CLIENTS, DEFAULT_STUDIO_WEBHOOK_LOGS, DEFAULT_WEBHOOK_LOGS, useApp } from "@/lib/app-store";
import { DeliveryType, WorkspaceUser } from "@/lib/app-types";
import { CORE_PLANS, PRICING_META, STUDIO_PLAN, formatEuro } from "@/lib/plans";

export default function SettingsPage() {
  const { state } = useApp();
  return <SettingsForm key={JSON.stringify(state.settings)} />;
}

function SettingsForm() {
  const {
    state,
    updateSettings,
    updateNotifyRules,
    retryWebhookLog,
    addUser,
    removeUser,
    resetDemoData,
    testDelivery,
  } = useApp();
  const isIt = state.locale === "it";

  const [companyName, setCompanyName] = useState(state.settings.companyName);
  const [notificationEmail, setNotificationEmail] = useState(
    state.settings.notificationEmail
  );
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    state.settings.deliveryType
  );
  const [folderPath, setFolderPath] = useState(state.settings.deliveryFolderPath);
  const [deliveryEmail, setDeliveryEmail] = useState(state.settings.deliveryEmail);
  const [webhookUrl, setWebhookUrl] = useState(state.settings.deliveryWebhookUrl);

  const roles = isIt
    ? { admin: "Amministratore", operator: "Operatore", viewer: "Lettore" }
    : { admin: "Administrator", operator: "Operator", viewer: "Viewer" };

  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<WorkspaceUser["role"]>("operator");
  const notifyRules = state.notifyRules ?? DEFAULT_NOTIFY_RULES;
  const webhookLogs =
    state.webhookLogs ??
    (state.activeAccountId === "studio" ? DEFAULT_STUDIO_WEBHOOK_LOGS : DEFAULT_WEBHOOK_LOGS);
  const ownEmail = DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId)?.email;

  const of = isIt ? "di" : "of";
  const pro = CORE_PLANS.find((p) => p.id === "pro")!;
  const clientCount = (state.clients ?? DEFAULT_STUDIO_CLIENTS).length;
  const plan: { name: string; price: string; usage: [string, string][] } =
    state.activeAccountId === "studio"
      ? {
          name: STUDIO_PLAN.name,
          price: `${formatEuro(STUDIO_PLAN.pricePerClientMonthly, state.locale)}${STUDIO_PLAN.priceUnit[state.locale]}`,
          usage: [
            [isIt ? "Clienti" : "Clients", `${clientCount}`],
            [isIt ? "Robot" : "Robots", `${state.robots.length}`],
            [isIt ? "Portali" : "Portals", `${state.connections.length}`],
          ],
        }
      : {
          name: pro.name,
          price: `${formatEuro(pro.priceMonthly, state.locale)}${PRICING_META.perMonth[state.locale]}`,
          usage: [
            [isIt ? "Robot" : "Robots", `${state.robots.length} ${of} ${pro.limits.robots[state.locale]}`],
            [isIt ? "Portali" : "Portals", `${state.connections.length} ${of} ${pro.limits.portals[state.locale]}`],
            [isIt ? "Utenti" : "Users", `${state.settings.users.length} ${of} ${pro.limits.users[state.locale]}`],
          ],
        };

  const [webhookLogModal, setWebhookLogModal] = useState<{
    id: string;
    status: number;
    time: string;
    robot: string;
    payload: string;
  } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      companyName,
      notificationEmail,
      deliveryType,
      deliveryFolderPath: folderPath,
      deliveryEmail,
      deliveryWebhookUrl: webhookUrl,
    });
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    addUser({
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
    });
    setInviteName("");
    setInviteEmail("");
  };

  const deliveryOptions: { id: DeliveryType; label: string; icon: React.ElementType }[] = [
    { id: "folder", label: isIt ? "Cartella / S3" : "Folder / S3", icon: FolderSync },
    { id: "email", label: "Email", icon: Mail },
    { id: "webhook", label: "Webhook", icon: Webhook },
  ];

  return (
    <AppShell>
      <div>
        <h1 className="page-title">
          {isIt ? "Impostazioni" : "Settings"}
        </h1>
      </div>

      {/* General & Delivery Form */}
      <form
        onSubmit={handleSave}
        className="mt-7 rounded-xl border border-[#EAE9E6] bg-white p-6 space-y-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-0" className="block text-caption font-semibold text-[#615D59] mb-1.5">
              {isIt ? "Nome azienda / studio" : "Company / firm name"}
            </label>
            <input
              id="field-0"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            />
          </div>
          <div>
            <label htmlFor="field-1" className="block text-caption font-semibold text-[#615D59] mb-1.5">
              {isIt ? "Email per gli avvisi" : "Notification & alert email"}
            </label>
            <input
              id="field-1"
              type="email"
              value={notificationEmail}
              onChange={(e) => setNotificationEmail(e.target.value)}
              className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            />
          </div>
        </div>

        <div className="border-t border-[#F1F0EE] pt-5">
          <label className="block text-sm font-bold text-[#191918] mb-3">
            {isIt ? "Dove inviare i documenti" : "Delivery destination"}
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-4">
            {deliveryOptions.map((opt) => {
              const Icon = opt.icon;
              const active = deliveryType === opt.id;
              return (
                <button
                  key={opt.id}
                  aria-pressed={active}
                  type="button"
                  onClick={() => setDeliveryType(opt.id)}
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "border-[#0066C4] bg-[#EBF5FE]/50 text-[#0066C4]"
                      : "border-[#E5E4E0] bg-white text-[#191918] hover:bg-[#F6F5F4]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {opt.label}
                  {active && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {deliveryType === "folder" && (
            <input
              aria-label={isIt ? "Percorso cartella" : "Folder path"}
              value={folderPath}
              onChange={(e) => setFolderPath(e.target.value)}
              placeholder="s3://tiflow-eu-prod/client/docs"
              className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-caption outline-none focus:border-[#0066C4]"
            />
          )}
          {deliveryType === "email" && (
            <input
              type="email"
              aria-label={isIt ? "Email di consegna" : "Delivery email"}
              value={deliveryEmail}
              onChange={(e) => setDeliveryEmail(e.target.value)}
              placeholder="studio@commercialisti.it"
              className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            />
          )}
          {deliveryType === "webhook" && (
            <input
              type="url"
              aria-label={isIt ? "URL webhook" : "Webhook URL"}
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://gestionale.azienda.it/webhook/tiflow"
              className="w-full rounded-[6px] border border-[#EAE9E6] px-3 py-2 font-mono text-caption outline-none focus:border-[#0066C4]"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#F1F0EE]">
          <button
            type="button"
            onClick={() =>
              testDelivery(
                deliveryType,
                deliveryType === "folder"
                  ? folderPath
                  : deliveryType === "email"
                    ? deliveryEmail
                    : webhookUrl
              )
            }
            className="rounded-[6px] border border-[#E5E4E0] bg-white px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
          >
            {isIt ? "Prova la consegna" : "Test delivery"}
          </button>
          <button
            type="submit"
            className="rounded-[6px] bg-[#0066C4] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
          >
            {isIt ? "Salva impostazioni" : "Save settings"}
          </button>
        </div>
      </form>

      {/* Team Users */}
      <div className="mt-6 rounded-xl border border-[#EAE9E6] bg-white p-6 space-y-5">
        <h2 className="text-base font-bold text-[#191918]">
          {isIt ? "Utenti e ruoli" : "People and roles"}
        </h2>

        <div className="divide-y divide-[#F1F0EE]">
          {state.settings.users.map((u) => (
            <div
              key={u.id}
              className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 py-3 text-sm"
            >
              <p className="col-start-1 row-start-1 min-w-0 self-center font-semibold text-[#191918]">{u.name}</p>
              <p className="col-span-2 row-start-2 text-caption text-[#615D59] sm:col-span-1">{u.email}</p>
              <div className="col-start-2 row-start-1 flex shrink-0 items-center gap-3 sm:row-span-2 sm:self-center">
                <span className="text-sm text-[#615D59]">
                  {roles[u.role]}
                </span>
                {u.email === ownEmail ? (
                  <span className="w-6 text-center text-caption text-[var(--ink-subtle)]">{isIt ? "tu" : "you"}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(isIt ? `Rimuovere ${u.name}?` : `Remove ${u.name}?`)) removeUser(u.id);
                    }}
                    className="p-1 text-[var(--ink-subtle)] hover:text-[#A83930] cursor-pointer"
                    aria-label={isIt ? "Rimuovi utente" : "Remove user"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleInvite}
          className="grid grid-cols-1 gap-3 pt-4 border-t border-[#F1F0EE] sm:grid-cols-12"
        >
          <input
            required
            aria-label={isIt ? "Nome" : "Name"}
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            placeholder={isIt ? "Nome" : "Name"}
            className="sm:col-span-3 min-w-0 rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
          />
          <input
            required
            type="email"
            aria-label={"Email"}
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="email@azienda.it"
            className="sm:col-span-4 rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
          />
          <select
            aria-label={isIt ? "Ruolo" : "Role"}
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as WorkspaceUser["role"])}
            className="sm:col-span-3 min-w-0 rounded-[6px] border border-[#EAE9E6] px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
          >
            <option value="admin">{roles.admin}</option>
            <option value="operator">{roles.operator}</option>
            <option value="viewer">{roles.viewer}</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-60 transition cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {isIt ? "Aggiungi" : "Add"}
          </button>
        </form>
      </div>

      {/* Notification Rules */}
      <div className="mt-6 rounded-xl border border-[#EAE9E6] bg-white p-6 space-y-4">
        <h2 className="text-base font-bold text-[#191918]">
          {isIt ? "Quando avvisarti" : "When to notify you"}
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
          {[
            { key: "pause" as const, label: isIt ? "Robot in pausa o errore" : "Robot paused or error" },
            { key: "repair" as const, label: isIt ? "Auto-riparazione applicata" : "Auto-repair applied" },
            { key: "twofa" as const, label: isIt ? "Richiesta verifica 2FA" : "2FA verification required" },
            { key: "mandate" as const, label: isIt ? "Mandato mancante o revocato" : "Mandate missing or revoked" },
          ].map((rule) => (
            <label
              key={rule.key}
              className="flex items-center gap-2.5 py-1 cursor-pointer text-[#191918]"
            >
              <input
                type="checkbox"
                checked={notifyRules[rule.key]}
                onChange={() => updateNotifyRules({ [rule.key]: !notifyRules[rule.key] })}
                className="h-4 w-4 accent-[#0066C4]"
              />
              <span>{rule.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Webhook delivery log, only when that is where files go */}
      {deliveryType === "webhook" && (
      <div className="mt-6 rounded-xl border border-[#EAE9E6] bg-white p-6 space-y-4">
        <h2 className="text-base font-bold text-[#191918]">
          {isIt ? "Ultime consegne via webhook" : "Latest webhook deliveries"}
        </h2>
        <div className="divide-y divide-[#F1F0EE]">
          {webhookLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                    log.status === 200
                      ? "bg-[#E6F4F1] text-[#086759]"
                      : "bg-[#FDF2F0] text-[#A83930]"
                  }`}
                >
                  HTTP {log.status}
                </span>
                <span className="font-semibold text-[#191918]">{log.robot}</span>
                <span className="text-caption text-[#615D59]">{log.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWebhookLogModal(log)}
                  className="rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-caption font-medium text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                >
                  Payload
                </button>
                {log.status !== 200 && (
                <button
                  type="button"
                  onClick={() => retryWebhookLog(log.id)}
                  className="inline-flex items-center gap-1 rounded-[5px] border border-[#EAE9E6] bg-white px-2.5 py-1 text-caption font-medium text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                >
                  {isIt ? "Reinvia" : "Retry"}
                </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {webhookLogModal && (
        <Dialog label={webhookLogModal.id} onDismiss={() => setWebhookLogModal(null)}>
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-[#EAE9E6] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#191918]">
                JSON · HTTP {webhookLogModal.status}
              </h3>
              <button
                type="button"
                onClick={() => setWebhookLogModal(null)}
                aria-label={isIt ? "Chiudi" : "Close"}
                className="rounded-md p-1 text-[var(--ink-subtle)] hover:bg-[#F6F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="rounded-lg bg-[#F6F5F4] p-4 font-mono text-xs overflow-x-auto text-[#191918]">
              {webhookLogModal.payload}
            </pre>
          </div>
        </Dialog>
      )}

      {/* Current plan and usage */}
      <div className="mt-6 rounded-xl border border-[#EAE9E6] bg-white p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold text-[#191918]">{isIt ? "Il tuo piano" : "Your plan"}</h2>
          <Link href="/#prezzi" className="text-caption font-semibold text-[#0066C4] hover:underline">
            {isIt ? "Confronta i piani" : "Compare plans"}
          </Link>
        </div>
        <p className="mt-3 text-sm text-[#191918] tabular-nums">
          <span className="font-semibold">{plan.name}</span>, {plan.price}
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-[#F1F0EE] pt-4 text-sm">
          {plan.usage.map(([label, value]) => (
            <div key={label}>
              <dt className="text-caption text-[#615D59]">{label}</dt>
              <dd className="mt-0.5 font-semibold text-[#191918] tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Reset local preview data */}
      <div className="mt-6 flex flex-wrap gap-3 items-center justify-between rounded-xl bg-[#F6F5F4] px-5 py-4 text-sm">
        <span className="text-[#615D59]">
          {isIt
            ? "Le modifiche vengono salvate in questo browser."
            : "Changes are saved in this browser."}
        </span>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(isIt ? "Ripristinare i dati di questo ambiente? Le modifiche andranno perse." : "Reset this workspace? Your changes will be lost.")) resetDemoData();
          }}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-1.5 text-caption font-semibold text-[#191918] hover:bg-[#FAF9F7] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {isIt ? "Ripristina dati" : "Reset data"}
        </button>
      </div>
    </AppShell>
  );
}
