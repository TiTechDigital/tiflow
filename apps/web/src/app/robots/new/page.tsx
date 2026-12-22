"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  FileText,
  LayoutTemplate,
  MousePointerClick,
  FilePenLine,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { useApp } from "@/lib/app-store";
import { GDO_TEMPLATES } from "@/lib/app-seed";
import { RobotStep } from "@/lib/app-types";

type Mode = "template" | "record" | "ai";

const SCHEDULES = [
  { cron: "0 7 * * *", it: "Ogni giorno · 07:00", en: "Daily · 07:00" },
  { cron: "0 * * * *", it: "Ogni ora", en: "Hourly" },
  { cron: "0 7 * * 1-5", it: "Lun–Ven · 07:00", en: "Mon–Fri · 07:00" },
  { cron: "0 8 * * 1", it: "Ogni lunedì · 08:00", en: "Mondays · 08:00" },
];

export default function NewRobotPage() {
  const { state } = useApp();
  return <RobotForm key={state.activeAccountId} />;
}

function RobotForm() {
  const router = useRouter();
  const { state, createRobot } = useApp();
  const isIt = state.locale === "it";

  const [mode, setMode] = useState<Mode>("template");
  const [selectedTplId, setSelectedTplId] = useState(GDO_TEMPLATES[0].id);

  const [customName, setName] = useState<string | null>(null);
  const [connectionId, setConnectionId] = useState(state.connections[0]?.id ?? "");
  const [scheduleCron, setScheduleCron] = useState(SCHEDULES[0].cron);
  const [expectedDocs, setExpectedDocs] = useState(12);

  // Recorder steps
  const [recordedSteps, setRecordedSteps] = useState<RobotStep[]>([
    {
      id: "rec-0",
      action: "goto",
      primarySelector: "https://fornitori.esempio.it/home",
      fallbackSelectors: [],
      intent: isIt ? "Apri la home del portale" : "Open portal home",
      expectedState: "nav.sidebar",
    },
  ]);

  // AI prompt draft
  const [customPrompt, setPrompt] = useState<string | null>(null);
  const prompt = customPrompt ?? (isIt
      ? "Ogni lunedì alle 08:00 entra nel portale, apri Premi fine anno, leggi la tabella ed esporta il CSV."
      : "Every Monday at 08:00 open the portal, go to Year-end rebates, extract the table, and download the CSV."
  );
  const [draftedSteps, setDraftedSteps] = useState<RobotStep[]>([]);
  const [drafting, setDrafting] = useState(false);

  const selectedTpl =
    GDO_TEMPLATES.find((tpl) => tpl.id === selectedTplId) ?? GDO_TEMPLATES[0];

  const name = customName ?? (isIt ? selectedTpl.nameIt : selectedTpl.nameEn);

  const handleSelectTemplate = (tplId: string) => {
    setSelectedTplId(tplId);
    const tpl = GDO_TEMPLATES.find((t) => t.id === tplId);
    if (tpl) {
      setName(null);
      setScheduleCron(tpl.scheduleCron);
      setExpectedDocs(tpl.expectedDocs);
    }
  };

  const recordAction = (step: Omit<RobotStep, "id">) => {
    setRecordedSteps((prev) => [
      ...prev,
      { ...step, id: `rec-${Date.now()}-${prev.length}` },
    ]);
  };

  const handleGenerateDraft = () => {
    setDrafting(true);
    setTimeout(() => {
      const lower = prompt.toLowerCase();
      const wantsCsv = lower.includes("csv") || lower.includes("excel");
      const wantsTable = lower.includes("tabell") || lower.includes("table");
      const menuText = lower.includes("prem") || lower.includes("rebate")
        ? (isIt ? "Premi fine anno" : "Year-end rebates")
        : lower.includes("addebit") || lower.includes("deduction") || lower.includes("penal")
          ? (isIt ? "Addebiti e penali" : "Deductions and penalties")
          : (isIt ? "Note di credito" : "Credit notes");

      const steps: RobotStep[] = [
        {
          id: "ai-1",
          action: "goto",
          primarySelector: "https://fornitori.esempio.it/home",
          fallbackSelectors: [],
          intent: isIt ? "Apri la dashboard del portale" : "Open portal dashboard",
          expectedState: "nav.main",
        },
        {
          id: "ai-2",
          action: "click",
          primarySelector: `nav a:has-text('${menuText}')`,
          fallbackSelectors: ["a[data-nav='documenti']"],
          intent: isIt ? `Apri la sezione «${menuText}»` : `Open “${menuText}” section`,
          expectedState: "main table",
        },
      ];
      if (wantsTable) {
        steps.push({
          id: "ai-3",
          action: "extractTable",
          primarySelector: "main table",
          fallbackSelectors: ["table.data-grid"],
          intent: isIt ? "Estrai i dati dalla tabella principale" : "Extract main table data",
          expectedState: "Righe >= 1",
        });
      }
      steps.push({
        id: "ai-4",
        action: "download",
        primarySelector: wantsCsv
          ? "button[data-export='csv']"
          : "button[data-export='pdf']",
        fallbackSelectors: [
          wantsCsv ? "button:has-text('CSV')" : "button:has-text('PDF')",
        ],
        intent: isIt
          ? `Scarica l'esportazione ${wantsCsv ? "CSV" : "PDF"}`
          : `Download the ${wantsCsv ? "CSV" : "PDF"} export`,
        expectedState: "File scaricato > 0",
      });

      setDraftedSteps(steps);
      setDrafting(false);
    }, 650);
  };

  const activeSteps =
    mode === "template"
      ? selectedTpl.steps
      : mode === "record"
        ? recordedSteps
        : draftedSteps;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !connectionId || activeSteps.length === 0) return;
    const sched = SCHEDULES.find((s) => s.cron === scheduleCron) ?? SCHEDULES[0];
    const created = createRobot({
      name: name.trim(),
      portalConnectionId: connectionId,
      scheduleCron: sched.cron,
      scheduleLabelIt: sched.it,
      scheduleLabelEn: sched.en,
      expectedDocs,
      steps: activeSteps,
    });
    router.push(`/robots/${created.id}`);
  };

  const modes: { id: Mode; label: string; icon: React.ElementType; desc: string }[] = [
    {
      id: "template",
      label: isIt ? "Da modello" : "Use a template",
      icon: LayoutTemplate,
      desc: isIt ? "Scegli il tipo di documento" : "Choose a document type",
    },
    {
      id: "record",
      label: isIt ? "Registra i passi" : "Record steps",
      icon: MousePointerClick,
      desc: isIt ? "Prova sul portale di esempio" : "Use the sample portal",
    },
    {
      id: "ai",
      label: isIt ? "Da descrizione" : "Describe the task",
      icon: FilePenLine,
      desc: isIt ? "Controlla la bozza dei passaggi" : "Review the proposed steps",
    },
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

      <h1 className="page-title">
        {isIt ? "Nuovo robot" : "New robot"}
      </h1>
      {/* Mode Selector */}
      <div className="mt-7 grid grid-cols-1 border-b border-[#EAE9E6] sm:grid-cols-3">
        {modes.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              aria-pressed={active}
              type="button"
              onClick={() => setMode(m.id)}
              className={`grid grid-cols-[auto_1fr] items-center gap-x-3 border-b-2 px-3 py-3 text-left transition cursor-pointer ${
                active
                  ? "border-[#0066C4] bg-[#EBF5FE]/40"
                  : "border-[#EAE9E6] bg-white hover:bg-[#FAF9F7]"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${active ? "text-[#0066C4]" : "text-[#615D59]"}`}
              />
              <p className="text-ui font-semibold text-[#191918]">
                {m.label}
              </p>
              <p className="col-start-2 text-sm text-[#615D59]">{m.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Mode Content */}
      <div className="mt-7">
        {mode === "template" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GDO_TEMPLATES.map((tpl) => {
              const selected = selectedTplId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  aria-pressed={selected}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`rounded-xl border p-5 text-left transition cursor-pointer ${
                    selected
                      ? "border-[#191918] bg-[#F6F5F4]"
                      : "border-[#EAE9E6] bg-white hover:bg-[#FAF9F7]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold text-[#191918]">
                      {isIt ? tpl.nameIt : tpl.nameEn}
                    </span>
                    {selected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0066C4] text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-caption text-[var(--ink-subtle)]">
                    {tpl.portalHint}
                  </p>
                  <p className="mt-2 text-sm leading-[1.55] text-[#615D59]">
                    {isIt ? tpl.descIt : tpl.descEn}
                  </p>
                  <p className="mt-3 text-caption font-semibold text-[#615D59]">
                    {tpl.steps.length} {isIt ? "passi inclusi" : "steps included"} · ~{tpl.expectedDocs}{" "}
                    {isIt ? "doc" : "docs"}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {mode === "record" && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Simulated remote browser */}
            <div className="lg:col-span-7 rounded-xl border border-[#EAE9E6] bg-white overflow-hidden">
              <div className="flex flex-wrap items-center justify-between border-b border-[#EAE9E6] bg-[#FAF9F7] px-4 py-2.5 text-caption font-mono text-[#615D59]">
                <span><span className="text-[#C4554D]">●</span> REC · fornitori.esempio.it/home</span>
                <span className="font-sans font-medium text-[#615D59]">
                  {isIt ? "Clicca per registrare" : "Click to record"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:min-h-[250px]">
                <div className="flex sm:flex-col sm:w-40 border-b sm:border-b-0 sm:border-r border-[#EAE9E6] bg-[#F6F5F4] p-2.5 sm:p-3 gap-1.5 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() =>
                      recordAction({
                        action: "click",
                        primarySelector: "nav a:has-text('Note di credito')",
                        fallbackSelectors: ["a[data-nav='doc-contabili']"],
                        intent: isIt ? "Apri Note di credito" : "Open Credit notes",
                        expectedState: "table.documents",
                      })
                    }
                    className="shrink-0 sm:w-full rounded-[5px] bg-white px-2.5 py-2 text-left text-caption font-medium text-[#191918] border border-[#E5E4E0] hover:border-[#0066C4] cursor-pointer whitespace-nowrap"
                  >
                    {isIt ? "Note di credito" : "Credit notes"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      recordAction({
                        action: "click",
                        primarySelector: "nav a:has-text('Premi')",
                        fallbackSelectors: [],
                        intent: isIt ? "Apri Premi fine anno" : "Open Rebates",
                        expectedState: "table.rebates",
                      })
                    }
                    className="shrink-0 sm:w-full rounded-[5px] bg-white px-2.5 py-2 text-left text-caption font-medium text-[#191918] border border-[#E5E4E0] hover:border-[#0066C4] cursor-pointer whitespace-nowrap"
                  >
                    {isIt ? "Premi di fine anno" : "Year-end rebates"}
                  </button>
                </div>
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      recordAction({
                        action: "extractTable",
                        primarySelector: "table.documents",
                        fallbackSelectors: ["main table"],
                        intent: isIt ? "Estrai tabella documenti" : "Extract documents table",
                        expectedState: "Righe >= 1",
                      })
                    }
                    className="w-full rounded-lg border border-dashed border-[#CFCBC4] p-4 text-left hover:border-[#0066C4] hover:bg-[#EBF5FE]/30 transition cursor-pointer"
                  >
                    <p className="text-caption font-semibold text-[#191918]">
                      {isIt ? "Tabella documenti (clicca per estrarre)" : "Documents table (click to extract)"}
                    </p>
                    <p className="mt-1 font-mono text-caption text-[var(--ink-subtle)]">
                      NC-2026/0418 · NC-2026/0419 · NC-2026/0420
                    </p>
                  </button>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        recordAction({
                          action: "download",
                          primarySelector: "button[data-export='pdf']",
                          fallbackSelectors: ["button:has-text('Scarica PDF')"],
                          intent: isIt ? "Scarica tutti i PDF" : "Download all PDFs",
                          expectedState: "PDF >= 1",
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#0066C4] px-3 py-1.5 text-caption font-semibold text-white cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {isIt ? "Scarica PDF" : "Download PDF"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        recordAction({
                          action: "download",
                          primarySelector: "button[data-export='csv']",
                          fallbackSelectors: ["button:has-text('CSV')"],
                          intent: isIt ? "Esporta CSV" : "Export CSV",
                          expectedState: "CSV >= 1",
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-3 py-1.5 text-caption font-semibold text-[#191918] cursor-pointer"
                    >
                      {isIt ? "Esporta CSV" : "Export CSV"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recorded steps list */}
            <div className="lg:col-span-5 rounded-xl bg-[#F6F5F4] p-4 space-y-2">
              <p className="text-caption font-bold text-[#191918] px-1">
                {isIt ? "Passi registrati" : "Recorded steps"} ({recordedSteps.length})
              </p>
              {recordedSteps.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-2 rounded-lg bg-white border border-[#EAE9E6] p-3 text-caption"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#0066C4]">
                      {idx + 1}. {s.action}
                    </span>
                    <p className="font-medium text-[#191918] truncate">{s.intent}</p>
                    <p className="font-mono text-xs text-[var(--ink-subtle)] truncate">
                      {s.primarySelector}
                    </p>
                  </div>
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setRecordedSteps((prev) => prev.filter((x) => x.id !== s.id))
                      }
                      className="p-1 text-[var(--ink-subtle)] hover:text-[#A83930] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === "ai" && (
          <div className="border-t border-[#EAE9E6] py-5 space-y-4">
            <label htmlFor="robot-description" className="block text-sm font-semibold text-[#191918]">
              {isIt
                ? "Quali documenti deve raccogliere il robot?"
                : "Describe what the robot should collect"}
            </label>
            <textarea
              id="robot-description"
              disabled={drafting}
              rows={3}
              value={prompt}
              onChange={(e) => { setPrompt(e.target.value); setDraftedSteps([]); }}
              className="w-full rounded-lg border border-[#E5E4E0] bg-white px-4 py-3 text-ui text-[#191918] outline-none focus:border-[#0066C4] resize-none"
            />
            <button
              type="button"
              onClick={handleGenerateDraft}
              disabled={drafting || !prompt.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#E5E4E0] bg-white px-4 py-2 text-sm font-semibold text-[#191918] hover:bg-[#F6F5F4] disabled:opacity-60 transition cursor-pointer"
            >
              <FilePenLine className="h-4 w-4" />
              {drafting
                ? isIt
                  ? "Generazione bozza…"
                  : "Drafting steps…"
                : isIt
                  ? "Prepara la bozza"
                  : "Draft steps"}
            </button>

            {draftedSteps.length > 0 && (
              <div className="pt-2 space-y-2">
                <p className="text-caption font-bold text-[#191918]">
                  {isIt
                    ? "Passaggi da verificare"
                    : "Steps to review"}
                </p>
                {draftedSteps.map((s, idx) => (
                  <div
                    key={s.id}
                    className="rounded-lg border border-[#EAE9E6] bg-white p-3.5 text-sm"
                  >
                    <span className="font-mono text-caption font-semibold text-[#0066C4]">
                      {idx + 1}. {s.action}
                    </span>
                    <span className="ml-2 font-medium text-[#191918]">
                      {s.intent}
                    </span>
                    <p className="mt-1 font-mono text-caption text-[#615D59]">
                      {s.primarySelector}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Shared Configuration & Save Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 border-t border-[#EAE9E6] pt-6 space-y-5"
      >
        <h2 className="text-base font-bold text-[#191918]">
          {isIt ? "Portale e frequenza" : "Final configuration"}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="field-1" className="block text-caption font-semibold text-[#615D59] mb-1.5">
              {isIt ? "Nome robot" : "Robot name"}
            </label>
            <input
              id="field-1"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-[6px] border border-[#EAE9E6] bg-white px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            />
          </div>

          <div>
            <label htmlFor="field-2" className="block text-caption font-semibold text-[#615D59] mb-1.5">
              {isIt ? "Portale collegato" : "Portal connection"}
            </label>
            <select
              id="field-2"
              value={connectionId}
              onChange={(e) => setConnectionId(e.target.value)}
              className="w-full rounded-[6px] border border-[#EAE9E6] bg-white px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            >
              {state.connections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {!c.mandateAccepted ? (isIt ? "(senza mandato)" : "(no mandate)") : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="field-3" className="block text-caption font-semibold text-[#615D59] mb-1.5">
              {isIt ? "Programmazione" : "Schedule"}
            </label>
            <select
              id="field-3"
              value={scheduleCron}
              onChange={(e) => setScheduleCron(e.target.value)}
              className="w-full rounded-[6px] border border-[#EAE9E6] bg-white px-3 py-2 text-sm outline-none focus:border-[#0066C4]"
            >
              {SCHEDULES.map((s) => (
                <option key={s.cron} value={s.cron}>
                  {isIt ? s.it : s.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1F0EE]">
          <p className="text-caption text-[#615D59]">
            {activeSteps.length}{" "}
            {isIt
              ? activeSteps.length === 1 ? "passo pronto al salvataggio" : "passi pronti al salvataggio"
              : activeSteps.length === 1 ? "step ready to save" : "steps ready to save"}
          </p>
          <button
            type="submit"
            disabled={activeSteps.length === 0}
            className="rounded-[6px] bg-[#0066C4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0061B8] disabled:opacity-50 transition cursor-pointer"
          >
            {isIt ? "Crea robot" : "Create robot"}
          </button>
        </div>
      </form>
    </AppShell>
  );
}
