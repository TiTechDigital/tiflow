"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Clock,
  History,
  Image as ImageIcon,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Wrench,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { RobotStatusBadge } from "@/components/app/StatusBadge";
import { useApp } from "@/lib/app-store";
import { stepText } from "@/lib/step-text";
import { StepAction } from "@/lib/app-types";

type TabId = "steps" | "versions" | "runs" | "repairs";

function fmtDate(iso: string, locale: "it" | "en") {
  return new Date(iso).toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatStepDuration(ms: number, isIt: boolean) {
  if (ms <= 0) return "—";
  if (ms < 1000) return `${ms}\u00A0ms`;
  return `${(ms / 1000).toLocaleString(isIt ? "it-IT" : "en-GB", { maximumFractionDigits: 1 })}\u00A0s`;
}

export default function RobotDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    state,
    runRobotNow,
    toggleRobotEnabled,
    rollbackRobotVersion,
    addRobotStep,
    updateRobotStep,
    deleteRobotStep,
    moveRobotStep,
    approveRepairProposal,
  } = useApp();

  const isIt = state.locale === "it";
  const robot = state.robots.find((r) => r.id === params.id);

  const [tab, setTab] = useState<TabId>("steps");
  const [showAddStep, setShowAddStep] = useState(false);
  const [newAction, setNewAction] = useState<StepAction>("click");
  const [newSelector, setNewSelector] = useState("");
  const [newIntent, setNewIntent] = useState("");
  const [newExpected, setNewExpected] = useState("");
  const [editingStepId, setEditingStepId] = useState<string | null>(null);
  const [editSelector, setEditSelector] = useState("");
  const [editIntent, setEditIntent] = useState("");
  const [editExpected, setEditExpected] = useState("");

  if (!robot) {
    return (
      <AppShell>
        <div className="py-16 text-center">
          <p className="text-base font-semibold text-[#191918]">
            {isIt ? "Robot non trovato" : "Robot not found"}
          </p>
          <Link
            href="/dashboard"
            className="mt-4 inline-flex items-center gap-1.5 text-ui font-medium text-[#0066C4] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {isIt ? "Torna ai robot" : "Back to robots"}
          </Link>
        </div>
      </AppShell>
    );
  }

  const activeVersion =
    robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
    robot.versions[robot.versions.length - 1];

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSelector.trim() || !newIntent.trim()) return;
    addRobotStep(robot.id, {
      action: newAction,
      primarySelector: newSelector.trim(),
      fallbackSelectors: [],
      intent: newIntent.trim(),
      expectedState: newExpected.trim() || "Elemento visibile",
    });
    setNewSelector("");
    setNewIntent("");
    setNewExpected("");
    setShowAddStep(false);
  };

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "steps", label: isIt ? "Passi" : "Steps", count: activeVersion.steps.length },
    { id: "versions", label: isIt ? "Versioni" : "Versions", count: robot.versions.length },
    { id: "runs", label: isIt ? "Esecuzioni" : "Runs", count: robot.runs.length },
    { id: "repairs", label: isIt ? "Riparazioni" : "Repairs", count: robot.repairNotes.length },
  ];

  return (
    <AppShell>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#615D59] hover:text-[#191918] mb-5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {isIt ? "Tutti i robot" : "All robots"}
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#EAE9E6]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="page-title">
              {robot.name}
            </h1>
            <RobotStatusBadge status={robot.status} locale={state.locale} />
          </div>
          <p className="mt-1.5 text-sm text-[#615D59]">
            {robot.portalName} ·{" "}
            {isIt ? robot.scheduleLabelIt : robot.scheduleLabelEn} ·{" "}
            <span className="font-mono">v{robot.activeVersionNumber}</span> · ~
            {robot.expectedDocs} {isIt ? "documenti attesi" : "expected docs"}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleRobotEnabled(robot.id)}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-3.5 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] transition cursor-pointer"
          >
            {robot.enabled ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                {isIt ? "Metti in pausa" : "Pause"}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                {isIt ? "Attiva" : "Enable"}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => runRobotNow(robot.id)}
            disabled={robot.status === "repairing"}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0061B8] disabled:opacity-60 transition cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {isIt ? "Esegui ora" : "Run now"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex items-center justify-between sm:justify-start border-b border-[#EAE9E6]">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`inline-flex items-center gap-2 border-b-2 px-0 sm:px-4 py-2.5 text-caption sm:text-ui font-semibold transition cursor-pointer whitespace-nowrap -mb-px ${
              tab === item.id
                ? "border-[#0066C4] text-[#191918]"
                : "border-transparent text-[#615D59] hover:text-[#191918]"
            }`}
          >
            {item.label}
            <span className="hidden sm:inline text-caption font-semibold text-[#615D59] tabular-nums">
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tab === "steps" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#615D59]">
                {isIt
                  ? `Passi attivi della versione v${activeVersion.versionNumber}`
                  : `Active steps in version v${activeVersion.versionNumber}`}
              </p>
              <button
                type="button"
                onClick={() => setShowAddStep((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#F6F5F4] px-3 py-1.5 text-caption font-semibold text-[#191918] hover:bg-[#EAE9E6] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {isIt ? "Aggiungi passo" : "Add step"}
              </button>
            </div>

            {showAddStep && (
              <form
                onSubmit={handleAddStep}
                className="rounded-xl border border-[#EAE9E6] bg-[#F6F5F4] p-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="field-0" className="block text-caption font-semibold text-[#191918] mb-1">
                    {isIt ? "Azione" : "Action"}
                  </label>
                  <select
                    id="field-0"
                    value={newAction}
                    onChange={(e) => setNewAction(e.target.value as StepAction)}
                    className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-sm"
                  >
                    {["goto", "click", "fill", "waitFor", "download", "extractTable"].map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="field-1" className="block text-caption font-semibold text-[#191918] mb-1">
                    {isIt ? "Selettore primario / URL" : "Primary selector / URL"}
                  </label>
                  <input
                    id="field-1"
                    required
                    value={newSelector}
                    onChange={(e) => setNewSelector(e.target.value)}
                    placeholder="button[data-action='export']"
                    className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 font-mono text-caption"
                  />
                </div>
                <div>
                  <label htmlFor="field-2" className="block text-caption font-semibold text-[#191918] mb-1">
                    {isIt ? "Obiettivo" : "Plain-language intent"}
                  </label>
                  <input
                    id="field-2"
                    required
                    value={newIntent}
                    onChange={(e) => setNewIntent(e.target.value)}
                    placeholder={isIt ? "Es. Scarica report mensile PDF" : "e.g. Download monthly PDF report"}
                    className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="field-3" className="block text-caption font-semibold text-[#191918] mb-1">
                    {isIt ? "Stato atteso dopo il passo" : "Expected state after step"}
                  </label>
                  <input
                    id="field-3"
                    value={newExpected}
                    onChange={(e) => setNewExpected(e.target.value)}
                    placeholder={isIt ? "Es. PDF scaricato > 0" : "e.g. Downloaded PDF > 0"}
                    className="w-full rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddStep(false)}
                    className="rounded-[6px] px-3 py-1.5 text-caption font-semibold text-[#615D59] hover:text-[#191918] cursor-pointer"
                  >
                    {isIt ? "Annulla" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="rounded-[6px] bg-[#0066C4] px-4 py-1.5 text-caption font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
                  >
                    {isIt ? "Salva nuova versione" : "Save new version"}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {activeVersion.steps.map((step, i) => {
                const isEditing = editingStepId === step.id;
                return (
                  <div
                    key={step.id}
                    className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-b border-[#EAE9E6] py-4 sm:grid-cols-[auto_1fr_auto] sm:items-start"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F6F5F4] font-mono text-caption font-bold text-[#191918]">
                      {i + 1}
                    </span>

                    {isEditing ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          updateRobotStep(robot.id, step.id, {
                            primarySelector: editSelector.trim(),
                            intent: editIntent.trim(),
                            expectedState: editExpected.trim(),
                          });
                          setEditingStepId(null);
                        }}
                        className="min-w-0 space-y-2.5"
                      >
                        <input
                          required
                          value={editIntent}
                          onChange={(e) => setEditIntent(e.target.value)}
                          placeholder={isIt ? "Obiettivo" : "Intent"}
                          className="w-full rounded-[6px] border border-[#E5E4E0] px-3 py-1.5 text-sm outline-none focus:border-[#0066C4]"
                        />
                        <input
                          required
                          value={editSelector}
                          onChange={(e) => setEditSelector(e.target.value)}
                          placeholder={isIt ? "Selettore primario" : "Primary selector"}
                          className="w-full rounded-[6px] border border-[#E5E4E0] px-3 py-1.5 font-mono text-caption outline-none focus:border-[#0066C4]"
                        />
                        <input
                          value={editExpected}
                          onChange={(e) => setEditExpected(e.target.value)}
                          placeholder={isIt ? "Stato atteso" : "Expected state"}
                          className="w-full rounded-[6px] border border-[#E5E4E0] px-3 py-1.5 text-caption outline-none focus:border-[#0066C4]"
                        />
                        <div className="flex justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setEditingStepId(null)}
                            className="rounded-[6px] px-3 py-1 text-caption font-semibold text-[#615D59] hover:text-[#191918] cursor-pointer"
                          >
                            {isIt ? "Annulla" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="rounded-[6px] bg-[#0066C4] px-3.5 py-1 text-caption font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
                          >
                            {isIt ? "Salva passo" : "Save step"}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-semibold wrap-anywhere">
                            {stepText(step.intent, isIt)}
                          </p>
                          <details className="mt-1 wrap-anywhere">
                            <summary className="cursor-pointer text-sm text-[#0066C4]">
                              {isIt ? "Dettagli tecnici" : "Technical details"}
                            </summary>
                            <code className="text-caption">{step.action}</code>
                          <p className="mt-2 font-mono text-caption text-[#4B5563] break-all">
                            {step.primarySelector}
                          </p>
                          {step.fallbackSelectors.length > 0 && (
                            <p className="mt-1 text-caption text-[var(--ink-subtle)]">
                              {isIt ? "Alternative: " : "Fallbacks: "}
                              <span className="font-mono">
                                {step.fallbackSelectors.join(" · ")}
                              </span>
                            </p>
                          )}
                          <p className="mt-2 text-caption text-[#615D59]">
                            {isIt ? "Risultato atteso: " : "Expected check: "}
                            <strong className="font-medium text-[#191918]">
                              {step.expectedState}
                            </strong>
                          </p>
                          </details>
                        </div>

                        <div className="col-start-2 flex items-center gap-2 sm:gap-1 sm:col-start-3">
                          <button
                            type="button"
                            disabled={i === 0}
                            onClick={() => moveRobotStep(robot.id, step.id, "up")}
                            className="rounded-md p-2.5 sm:p-1.5 text-[var(--ink-subtle)] hover:bg-[#F6F5F4] hover:text-[#191918] disabled:opacity-30 cursor-pointer"
                            aria-label={isIt ? "Sposta su" : "Move up"}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={i === activeVersion.steps.length - 1}
                            onClick={() => moveRobotStep(robot.id, step.id, "down")}
                            className="rounded-md p-2.5 sm:p-1.5 text-[var(--ink-subtle)] hover:bg-[#F6F5F4] hover:text-[#191918] disabled:opacity-30 cursor-pointer"
                            aria-label={isIt ? "Sposta giù" : "Move down"}
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingStepId(step.id);
                              setEditSelector(step.primarySelector);
                              setEditIntent(stepText(step.intent, isIt));
                              setEditExpected(step.expectedState);
                            }}
                            className="rounded-md p-2.5 sm:p-1.5 text-[var(--ink-subtle)] hover:bg-[#F6F5F4] hover:text-[#0066C4] cursor-pointer"
                            aria-label={isIt ? "Modifica passaggio" : "Edit step"}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(isIt ? "Eliminare questo passaggio?" : "Delete this step?")) deleteRobotStep(robot.id, step.id);
                            }}
                            className="rounded-md p-2.5 sm:p-1.5 text-[var(--ink-subtle)] hover:bg-[#FDF2F0] hover:text-[#A83930] cursor-pointer"
                            aria-label={isIt ? "Elimina passaggio" : "Delete step"}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "versions" && (
          <div className="space-y-3">
            {[...robot.versions]
              .sort((a, b) => b.versionNumber - a.versionNumber)
              .map((ver) => {
                const isActive = ver.versionNumber === robot.activeVersionNumber;
                return (
                  <div
                    key={ver.id}
                    className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isActive
                        ? "border-[#0066C4] bg-[#EBF5FE]/35"
                        : "border-[#EAE9E6] bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <History className="h-4 w-4 text-[#615D59]" />
                        <span className="font-mono text-ui font-bold text-[#191918]">
                          v{ver.versionNumber}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-caption font-semibold ${
                            ver.createdBy === "self_repair"
                              ? "bg-[#E6F4F1] text-[#086759]"
                              : "bg-[#F6F5F4] text-[#615D59]"
                          }`}
                        >
                          {ver.createdBy === "self_repair"
                            ? isIt
                              ? "Auto-riparazione"
                              : "Self-repair"
                            : isIt
                              ? "Utente"
                              : "User"}
                        </span>
                        {isActive && (
                          <span className="rounded bg-[#0066C4] px-2 py-0.5 text-xs font-bold text-white">
                            {isIt ? "ATTIVA" : "ACTIVE"}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-[#191918]">
                        {isIt ? ver.noteIt : ver.noteEn}
                      </p>
                      <p className="mt-1 text-caption text-[var(--ink-subtle)]">
                        {fmtDate(ver.createdAt, state.locale)} ·{" "}
                        {ver.steps.length} {isIt ? "passi" : "steps"}
                      </p>
                    </div>

                    {!isActive && (
                      <button
                        type="button"
                        onClick={() =>
                          rollbackRobotVersion(robot.id, ver.versionNumber)
                        }
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-3.5 py-2 text-caption font-semibold text-[#191918] hover:bg-[#F6F5F4] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {isIt ? "Ripristina" : "Rollback"}
                      </button>
                    )}
                  </div>
                );
              })}
          </div>
        )}

        {tab === "runs" && (
          <div className="space-y-4">
            {robot.runs.length === 0 ? (
              <div className="rounded-xl bg-[#F6F5F4] p-8 text-center text-ui text-[#615D59]">
                {isIt
                  ? "Nessuna esecuzione ancora registrata. Premi «Esegui ora» per avviare la prima."
                  : "No runs recorded yet. Click “Run now” to trigger the first one."}
              </div>
            ) : (
              robot.runs.map((run) => (
                <div
                  key={run.id}
                  className="rounded-xl border border-[#EAE9E6] bg-white overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE9E6] bg-[#FAF9F7] px-5 py-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {run.status === "success" || run.status === "repaired" ? (
                        <CheckCircle2 className="h-4 w-4 text-[#086759]" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-[#A83930]" />
                      )}
                      <span className="font-semibold text-[#191918]">
                        {fmtDate(run.startedAt, state.locale)}
                      </span>
                      <span className="font-mono text-caption text-[var(--ink-subtle)]">
                        v{run.versionNumber}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-caption text-[#615D59] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {run.durationSec.toLocaleString(isIt ? "it-IT" : "en-GB", { maximumFractionDigits: 1 })} s
                      </span>
                      <span className="font-semibold text-[#191918]">
                        {run.documentsCollected} {isIt ? "doc" : "docs"}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    {run.alarms.length > 0 && (run.status === "repaired" ? (
                      <div className="rounded-lg border border-[#BFDDF6] bg-[#EBF5FE] px-3.5 py-2.5 text-caption text-[#0A4F8F] space-y-1">
                        <div className="font-semibold">
                          {isIt ? "Modifica del portale rilevata e riparata" : "Portal change detected and repaired"}
                        </div>
                        {run.alarms.map((a) => (
                          <div key={a}>{stepText(a, isIt)}</div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-lg border border-[#F5D0C9] bg-[#FDF2F0] px-3.5 py-2.5 text-caption text-[#9C2F27] space-y-1">
                        {run.alarms.map((a) => (
                          <div key={a}>• {stepText(a, isIt)}</div>
                        ))}
                      </div>
                    ))}

                    <div className="space-y-1.5">
                      {run.stepLogs.map((sl) => (
                        <div
                          key={sl.stepId}
                          className="flex items-start justify-between gap-3 rounded-md bg-[#F6F5F4] px-3 py-2 text-caption"
                        >
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span
                              className={`h-1.5 w-1.5 rounded-full shrink-0 translate-y-[-1px] ${
                                sl.status === "ok"
                                  ? "bg-[#0F7B6C]"
                                  : sl.status === "repaired"
                                    ? "bg-[#0066C4]"
                                    : sl.status === "failed"
                                      ? "bg-[#C4554D]"
                                      : "bg-[#918C86]"
                              }`}
                            />
                            <span className="font-mono text-caption text-[#615D59]">
                              {sl.action}
                            </span>
                            <span className="min-w-0 font-medium text-[#191918] wrap-anywhere">
                              {stepText(sl.intent, isIt)}
                            </span>
                          </div>
                          <span className="shrink-0 whitespace-nowrap font-mono text-caption text-[var(--ink-subtle)] tabular-nums">
                            {formatStepDuration(sl.durationMs, isIt)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {run.hasFailureScreenshot && (
                      <div className="mt-2 inline-flex items-center gap-2 rounded-md border border-[#EAE9E6] bg-[#FAF9F7] px-3 py-1.5 text-caption text-[#615D59]">
                        <ImageIcon className="h-3.5 w-3.5" />
                        {isIt
                          ? "Schermata salvata con i dati personali oscurati"
                          : "Masked failure screenshot saved (PII hidden)"}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "repairs" && (
          <div className="space-y-4">
            {robot.repairNotes.length === 0 ? (
              <div className="rounded-xl bg-[#F6F5F4] p-8 text-center text-ui text-[#615D59]">
                {isIt
                  ? "Nessuna riparazione registrata."
                  : "No repairs needed so far — this robot has been running smoothly."}
              </div>
            ) : (
              robot.repairNotes.map((rn) => (
                <div
                  key={rn.id}
                  className="rounded-xl border border-[#EAE9E6] bg-white p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-[#0066C4]" />
                      <span className="text-ui font-bold text-[#191918]">
                        v{rn.fromVersion} →{" "}
                        {rn.toVersion ? `v${rn.toVersion}` : isIt ? "In attesa" : "Pending"}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-caption font-semibold ${
                          rn.applied
                            ? "bg-[#E6F4F1] text-[#086759]"
                            : "bg-[#FDF2F0] text-[#A83930]"
                        }`}
                      >
                        {rn.applied
                          ? isIt
                            ? "Applicata"
                            : "Applied"
                          : isIt
                            ? "Da verificare"
                            : "Paused (low confidence)"}
                      </span>
                    </div>
                    <span className="text-caption text-[var(--ink-subtle)]">
                      {fmtDate(rn.createdAt, state.locale)}
                    </span>
                  </div>

                  <p className="text-ui leading-[1.6] text-[#191918]">
                    {isIt ? rn.summaryIt : rn.summaryEn}
                  </p>

                  {/* Confidence bar */}
                  <div>
                    <div className="flex items-center justify-between text-caption mb-1.5 tabular-nums">
                      <span className="text-[#615D59]">
                        {isIt ? "Affidabilità stimata · soglia 0,80" : "Estimated confidence · threshold 0.80"}
                      </span>
                      <span className="font-mono font-semibold text-[#191918]">
                        {rn.confidence.toLocaleString(isIt ? "it-IT" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#F1F0EE] overflow-hidden relative">
                      <div
                        className={`h-full rounded-full ${
                          rn.confidence >= 0.8 ? "bg-[#0F7B6C]" : "bg-[#C4554D]"
                        }`}
                        style={{ width: `${Math.round(rn.confidence * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Selector diff */}
                  <div className="rounded-lg bg-[#F6F5F4] p-4 font-mono text-caption space-y-1.5 overflow-x-auto">
                    <div className="text-[#A83930]">- {rn.oldSelector}</div>
                    <div className="text-[#086759]">+ {rn.newSelector}</div>
                  </div>

                  {/* Visual Before / After PII-masked DOM snapshot */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#EAE9E6] bg-[#FAF9F7] p-3.5 text-caption">
                      <div className="flex items-center justify-between text-[#615D59] mb-2">
                        <span className="font-semibold">{isIt ? "Prima" : "Before"} · v{rn.fromVersion}</span>
                        <span className="font-mono text-xs">[PII MASKED]</span>
                      </div>
                      <div className="rounded border border-dashed border-[#D4D3D0] bg-white p-2.5 font-mono text-xs text-[#A83930] break-all">
                        {rn.oldSelector}
                      </div>
                    </div>
                    <div className="rounded-lg border border-[#C2E3DC] bg-[#E6F4F1]/45 p-3.5 text-caption">
                      <div className="flex items-center justify-between text-[#086759] mb-2">
                        <span className="font-semibold">
                          {isIt ? "Dopo" : "After"} · {rn.toVersion ? `v${rn.toVersion}` : isIt ? "proposta" : "proposed"}
                        </span>
                        <span className="font-mono text-xs">[PII MASKED]</span>
                      </div>
                      <div className="rounded border border-[#C2E3DC] bg-white p-2.5 font-mono text-xs text-[#086759] break-all">
                        {rn.newSelector}
                      </div>
                    </div>
                  </div>

                  {!rn.applied && (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => approveRepairProposal(robot.id, rn.id)}
                        className="rounded-[6px] bg-[#0066C4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0061B8] cursor-pointer"
                      >
                        {isIt
                          ? "Approva proposta e riprendi robot"
                          : "Approve proposal & resume robot"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
