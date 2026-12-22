"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityEvent,
  AppState,
  ClientRecord,
  DeliveryType,
  Locale,
  NotifyRules,
  PortalConnection,
  Robot,
  RobotStep,
  UserProfile,
  WebhookLog,
  WorkspaceUser,
} from "./app-types";
import { DEMO_ACCOUNTS, INITIAL_APP_STATE, STUDIO_APP_STATE } from "./app-seed";

export const DEFAULT_NOTIFY_RULES: NotifyRules = {
  pause: true,
  repair: true,
  twofa: true,
  mandate: true,
};

export const DEFAULT_WEBHOOK_LOGS: WebhookLog[] = [
  {
    id: "wh-101",
    status: 200,
    time: "21 dic · 07:01",
    robot: "Note di credito Esselunga",
    payload: JSON.stringify(
      { event: "run.completed", robot: "esselunga-nc", docs: 14, version: 2 },
      null,
      2
    ),
  },
  {
    id: "wh-100",
    status: 504,
    time: "20 dic · 07:00",
    robot: "Premi fine anno Coop",
    payload: JSON.stringify(
      { event: "run.completed", robot: "coop-premi", docs: 6, error: "Gateway timeout" },
      null,
      2
    ),
  },
];

export const DEFAULT_STUDIO_WEBHOOK_LOGS: WebhookLog[] = [
  {
    id: "wh-201",
    status: 200,
    time: "21 dic · 07:02",
    robot: "Valsesia · Note di credito Esselunga",
    payload: JSON.stringify(
      { event: "run.completed", robot: "valsesia-esselunga-nc", docs: 22, version: 2 },
      null,
      2
    ),
  },
  {
    id: "wh-200",
    status: 504,
    time: "21 dic · 06:55",
    robot: "Novarese · Addebiti Conad",
    payload: JSON.stringify(
      { event: "run.completed", robot: "novarese-conad-addebiti", docs: 7, error: "Gateway timeout" },
      null,
      2
    ),
  },
];

// Names match PortalConnection.clientName in the studio seed. VAT numbers are deliberately invalid.
export const DEFAULT_STUDIO_CLIENTS: ClientRecord[] = [
  {
    id: "cli-1",
    name: "Salumificio Valsesia",
    vat: "IT01843210020",
    contactEmail: "contabilita@salumificiovalsesia.it",
    city: "Borgosesia (VC)",
    notes: "Invio riepiloghi mensili ogni 1° lavorativo.",
  },
  {
    id: "cli-2",
    name: "Riso del Vercellese",
    vat: "IT02499120030",
    contactEmail: "ufficio.fatture@risodelvercellese.it",
    city: "Vercelli (VC)",
  },
  {
    id: "cli-3",
    name: "Pastificio Novarese",
    vat: "IT02148930030",
    contactEmail: "amministrazione@pastificionovarese.it",
    city: "Novara (NO)",
  },
];

const STORAGE_KEY = "tiflow-app-state-v1";

interface Toast {
  id: string;
  message: string;
  tone: "info" | "success" | "warn";
}

interface AppContextValue {
  /** False until the saved workspace has been read, so nobody sees another workspace flash by. */
  ready: boolean;
  state: AppState;
  toasts: Toast[];
  dismissToast: (id: string) => void;
  notify: (message: string, tone?: Toast["tone"]) => void;
  setLocale: (locale: Locale) => void;
  toggleRobotEnabled: (robotId: string) => void;
  runRobotNow: (robotId: string) => void;
  rollbackRobotVersion: (robotId: string, versionNumber: number) => void;
  addRobotStep: (robotId: string, step: Omit<RobotStep, "id">) => void;
  updateRobotStep: (robotId: string, stepId: string, patch: Partial<Omit<RobotStep, "id">>) => void;
  deleteRobotStep: (robotId: string, stepId: string) => void;
  moveRobotStep: (robotId: string, stepId: string, direction: "up" | "down") => void;
  approveRepairProposal: (robotId: string, repairNoteId: string) => void;
  testDelivery: (deliveryType: DeliveryType, target: string) => void;
  createRobot: (payload: {
    name: string;
    portalConnectionId: string;
    scheduleCron: string;
    scheduleLabelIt: string;
    scheduleLabelEn: string;
    expectedDocs: number;
    steps: RobotStep[];
  }) => Robot;
  toggleMandate: (connectionId: string) => void;
  reconnectConnection: (connectionId: string) => void;
  addConnection: (payload: {
    name: string;
    portalUrl: string;
    mandateAccepted: boolean;
    credentialsStored: boolean;
  }) => void;
  updateSettings: (patch: {
    companyName?: string;
    notificationEmail?: string;
    deliveryType?: DeliveryType;
    deliveryFolderPath?: string;
    deliveryEmail?: string;
    deliveryWebhookUrl?: string;
  }) => void;
  updateNotifyRules: (patch: Partial<NotifyRules>) => void;
  retryWebhookLog: (logId: string) => void;
  markDocResent: (docId: string, fileName: string) => void;
  addClient: (client: Omit<ClientRecord, "id">) => void;
  updateClient: (clientId: string, patch: Partial<Omit<ClientRecord, "id">>) => void;
  removeClient: (clientId: string) => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  addUser: (user: Omit<WorkspaceUser, "id">) => void;
  removeUser: (userId: string) => void;
  switchAccount: (accountId: "pmi" | "studio") => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function workspaceKey(id: AppState["activeAccountId"]) {
  return `${STORAGE_KEY}:${id}`;
}

// Older versions kept a single workspace at STORAGE_KEY.
function readWorkspace(key: string): AppState | undefined {
  try {
    let raw = localStorage.getItem(key);
    if (raw === "pmi" || raw === "studio") raw = localStorage.getItem(workspaceKey(raw));
    if (!raw) return;
    const saved: AppState = JSON.parse(raw);
    if (!Array.isArray(saved?.robots) || !Array.isArray(saved.connections) || !saved.settings) return;
    if (saved.activeAccountId !== "pmi" && saved.activeAccountId !== "studio") return;
    // Refresh only the built-in examples, keeping user-generated events intact.
    const seed = saved.activeAccountId === "studio" ? STUDIO_APP_STATE : INITIAL_APP_STATE;
    saved.activity = saved.activity.map(event => seed.activity.find(e => e.id === event.id) ?? event);
    for (const connection of saved.connections) {
      if (saved.activeAccountId === "studio") {
        connection.clientName ??= STUDIO_APP_STATE.connections.find(c => c.id === connection.id)?.clientName;
      }
    }
    // A simulated run cannot resume after leaving the workspace.
    for (const robot of saved.robots) {
      if (robot.status === "repairing") robot.status = robot.enabled ? "healthy" : "paused";
    }
    return saved;
  } catch {
    return;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_APP_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const saved = readWorkspace(STORAGE_KEY);
    if (saved) setState(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(workspaceKey(state.activeAccountId), JSON.stringify(state));
      localStorage.setItem(STORAGE_KEY, state.activeAccountId);
    } catch {
      // Storage is optional in private browsing.
    }
  }, [state, hydrated]);

  const pushToast = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const id = makeId("toast");
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.locale;
  }, [state.locale]);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  }, []);

  const toggleRobotEnabled = useCallback(
    (robotId: string) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const conn = prev.connections.find((c) => c.id === robot.portalConnectionId);

        if (!robot.enabled && conn && !conn.mandateAccepted) {
          pushToast(
            prev.locale === "it"
              ? "Mandato scritto mancante: abilitalo in Connessioni prima di attivare il robot."
              : "Missing written mandate: enable it in Connections before activating this robot.",
            "warn"
          );
          return prev;
        }

        const nextEnabled = !robot.enabled;
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "pause",
          actor: "user",
          robotId: robot.id,
          robotName: robot.name,
          titleIt: nextEnabled ? "Robot riattivato" : "Robot messo in pausa",
          titleEn: nextEnabled ? "Robot resumed" : "Robot paused",
          detailIt: nextEnabled
            ? "Riprende la normale programmazione automatica."
            : "Sospeso manualmente dall'utente.",
          detailEn: nextEnabled
            ? "Resumes its normal schedule."
            : "Paused manually by user.",
          createdAt: new Date().toISOString(),
        };

        pushToast(
          prev.locale === "it"
            ? nextEnabled
              ? `${robot.name} attivato`
              : `${robot.name} in pausa`
            : nextEnabled
              ? `${robot.name} enabled`
              : `${robot.name} paused`,
          "info"
        );

        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  enabled: nextEnabled,
                  status: nextEnabled
                    ? r.status === "paused"
                      ? "healthy"
                      : r.status
                    : "paused",
                }
              : r
          ),
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const runRobotNow = useCallback(
    (robotId: string) => {
      const target = state.robots.find((r) => r.id === robotId);
      if (!target) return;
      const conn = state.connections.find((c) => c.id === target.portalConnectionId);

      if (conn && !conn.mandateAccepted) {
        pushToast(
          state.locale === "it"
            ? "Impossibile eseguire: mandato scritto non accettato."
            : "Cannot run: written mandate is not accepted.",
          "warn"
        );
        return;
      }

      if (conn && conn.status === "needs_2fa") {
        pushToast(
          state.locale === "it"
            ? "Sessione in attesa di 2FA: completala in Connessioni."
            : "Session waiting for 2FA: complete it in Connections.",
          "warn"
        );
        return;
      }

      // Transition into repairing/running state briefly
      setState((prev) => ({
        ...prev,
        robots: prev.robots.map((r) =>
          r.id === robotId ? { ...r, status: "repairing" } : r
        ),
      }));

      pushToast(
        state.locale === "it"
          ? `Esecuzione avviata: ${target.name}`
          : `Run started: ${target.name}`,
        "info"
      );

      setTimeout(() => {
        setState((prev) => {
          const robot = prev.robots.find((r) => r.id === robotId);
          if (!robot) return prev;
          const now = new Date().toISOString();
          const activeVer =
            robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
            robot.versions[robot.versions.length - 1];

          const newRun = {
            id: makeId("run"),
            robotId: robot.id,
            versionNumber: robot.activeVersionNumber,
            status: "success" as const,
            startedAt: now,
            finishedAt: now,
            durationSec: 3.4,
            documentsCollected: robot.expectedDocs,
            alarms: [],
            stepLogs: activeVer.steps.map((s) => ({
              stepId: s.id,
              action: s.action,
              intent: s.intent,
              status: "ok" as const,
              durationMs: 640,
              selectorUsed: s.primarySelector,
            })),
          };

          const event: ActivityEvent = {
            id: makeId("act"),
            type: "run",
            actor: "robot",
            robotId: robot.id,
            robotName: robot.name,
            titleIt: `Esecuzione completata (${robot.expectedDocs} documenti)`,
            titleEn: `Run completed (${robot.expectedDocs} documents)`,
            detailIt: `Avvio manuale · v${robot.activeVersionNumber}`,
            detailEn: `Manual run · v${robot.activeVersionNumber}`,
            createdAt: now,
          };

          pushToast(
            prev.locale === "it"
              ? `${robot.name}: ${robot.expectedDocs} documenti raccolti`
              : `${robot.name}: ${robot.expectedDocs} documents collected`,
            "success"
          );

          return {
            ...prev,
            runsToday: prev.runsToday + 1,
            robots: prev.robots.map((r) =>
              r.id === robotId
                ? {
                    ...r,
                    status: "healthy",
                    enabled: true,
                    lastRunAt: now,
                    runs: [newRun, ...r.runs],
                  }
                : r
            ),
            activity: [event, ...prev.activity],
          };
        });
      }, 1500);
    },
    [state.connections, state.locale, state.robots, pushToast]
  );

  const rollbackRobotVersion = useCallback(
    (robotId: string, versionNumber: number) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "rollback",
          actor: "user",
          robotId: robot.id,
          robotName: robot.name,
          titleIt: `Ripristino della versione v${versionNumber}`,
          titleEn: `Rolled back to version v${versionNumber}`,
          detailIt: `Versione attiva cambiata da v${robot.activeVersionNumber} a v${versionNumber}.`,
          detailEn: `Active version switched from v${robot.activeVersionNumber} to v${versionNumber}.`,
          createdAt: new Date().toISOString(),
        };
        pushToast(
          prev.locale === "it"
            ? `Versione v${versionNumber} ripristinata`
            : `Restored version v${versionNumber}`,
          "success"
        );
        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? { ...r, activeVersionNumber: versionNumber, status: "healthy" }
              : r
          ),
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const addRobotStep = useCallback(
    (robotId: string, step: Omit<RobotStep, "id">) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const latestVer =
          robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
          robot.versions[robot.versions.length - 1];
        const nextNum = Math.max(...robot.versions.map((v) => v.versionNumber)) + 1;
        const newVersion = {
          id: makeId("ver"),
          versionNumber: nextNum,
          createdAt: new Date().toISOString(),
          createdBy: "user" as const,
          noteIt: `Aggiunto nuovo passo: ${step.intent}`,
          noteEn: `Added new step: ${step.intent}`,
          steps: [...latestVer.steps, { ...step, id: makeId("st") }],
        };
        pushToast(
          prev.locale === "it"
            ? `Nuova versione v${nextNum} salvata`
            : `Saved new version v${nextNum}`,
          "success"
        );
        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  activeVersionNumber: nextNum,
                  versions: [...r.versions, newVersion],
                }
              : r
          ),
        };
      });
    },
    [pushToast]
  );

  const updateRobotStep = useCallback(
    (robotId: string, stepId: string, patch: Partial<Omit<RobotStep, "id">>) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const latestVer =
          robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
          robot.versions[robot.versions.length - 1];
        const nextNum = Math.max(...robot.versions.map((v) => v.versionNumber)) + 1;
        const newSteps = latestVer.steps.map((s) =>
          s.id === stepId ? { ...s, ...patch } : s
        );
        const now = new Date().toISOString();
        pushToast(
          prev.locale === "it"
            ? `Passo aggiornato (v${nextNum})`
            : `Step updated (v${nextNum})`,
          "success"
        );
        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  activeVersionNumber: nextNum,
                  versions: [
                    ...r.versions,
                    {
                      id: makeId("ver"),
                      versionNumber: nextNum,
                      createdAt: now,
                      createdBy: "user" as const,
                      noteIt: "Modificato passo esistente dall'utente.",
                      noteEn: "Updated existing step by user.",
                      steps: newSteps,
                    },
                  ],
                }
              : r
          ),
        };
      });
    },
    [pushToast]
  );

  const deleteRobotStep = useCallback(
    (robotId: string, stepId: string) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const latestVer =
          robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
          robot.versions[robot.versions.length - 1];
        if (latestVer.steps.length <= 1) {
          pushToast(
            prev.locale === "it"
              ? "Un robot deve avere almeno un passo."
              : "A robot must keep at least one step.",
            "warn"
          );
          return prev;
        }
        const nextNum = Math.max(...robot.versions.map((v) => v.versionNumber)) + 1;
        const newSteps = latestVer.steps.filter((s) => s.id !== stepId);
        pushToast(
          prev.locale === "it"
            ? `Passo rimosso (v${nextNum})`
            : `Step removed (v${nextNum})`,
          "info"
        );
        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  activeVersionNumber: nextNum,
                  versions: [
                    ...r.versions,
                    {
                      id: makeId("ver"),
                      versionNumber: nextNum,
                      createdAt: new Date().toISOString(),
                      createdBy: "user" as const,
                      noteIt: "Rimosso passo dall'utente.",
                      noteEn: "Removed step by user.",
                      steps: newSteps,
                    },
                  ],
                }
              : r
          ),
        };
      });
    },
    [pushToast]
  );

  const moveRobotStep = useCallback(
    (robotId: string, stepId: string, direction: "up" | "down") => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const latestVer =
          robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
          robot.versions[robot.versions.length - 1];
        const idx = latestVer.steps.findIndex((s) => s.id === stepId);
        if (idx === -1) return prev;
        const targetIdx = direction === "up" ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= latestVer.steps.length) return prev;
        const copySteps = [...latestVer.steps];
        const [moved] = copySteps.splice(idx, 1);
        copySteps.splice(targetIdx, 0, moved);
        const nextNum = Math.max(...robot.versions.map((v) => v.versionNumber)) + 1;
        pushToast(
          prev.locale === "it"
            ? `Ordine passi aggiornato (v${nextNum})`
            : `Step order updated (v${nextNum})`,
          "info"
        );
        return {
          ...prev,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  activeVersionNumber: nextNum,
                  versions: [
                    ...r.versions,
                    {
                      id: makeId("ver"),
                      versionNumber: nextNum,
                      createdAt: new Date().toISOString(),
                      createdBy: "user" as const,
                      noteIt: "Riordinati i passi del robot.",
                      noteEn: "Reordered robot steps.",
                      steps: copySteps,
                    },
                  ],
                }
              : r
          ),
        };
      });
    },
    [pushToast]
  );

  const testDelivery = useCallback(
    (deliveryType: DeliveryType, target: string) => {
      const trimmed = target.trim();
      if (!trimmed) {
        pushToast(
          state.locale === "it"
            ? "Inserisci una destinazione valida prima di testare."
            : "Enter a valid destination before testing.",
          "warn"
        );
        return;
      }
      const label =
        deliveryType === "folder"
          ? "S3 / Folder"
          : deliveryType === "email"
            ? "Email"
            : "Webhook";
      pushToast(
        state.locale === "it"
          ? `Test ${label} riuscito → ${trimmed}`
          : `${label} test passed → ${trimmed}`,
        "success"
      );
    },
    [state.locale, pushToast]
  );

  const approveRepairProposal = useCallback(
    (robotId: string, repairNoteId: string) => {
      setState((prev) => {
        const robot = prev.robots.find((r) => r.id === robotId);
        if (!robot) return prev;
        const note = robot.repairNotes.find((n) => n.id === repairNoteId);
        if (!note) return prev;
        const nextNum = Math.max(...robot.versions.map((v) => v.versionNumber)) + 1;
        const baseVer =
          robot.versions.find((v) => v.versionNumber === robot.activeVersionNumber) ??
          robot.versions[robot.versions.length - 1];
        const updatedSteps = baseVer.steps.map((s) =>
          s.primarySelector === note.oldSelector
            ? {
                ...s,
                primarySelector: note.newSelector,
                fallbackSelectors: [s.primarySelector, ...s.fallbackSelectors],
              }
            : s
        );
        const now = new Date().toISOString();
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "repair",
          actor: "user",
          robotId: robot.id,
          robotName: robot.name,
          titleIt: `Riparazione approvata manualmente (v${nextNum})`,
          titleEn: `Repair proposal manually approved (v${nextNum})`,
          detailIt: `Applicato nuovo selettore: ${note.newSelector}`,
          detailEn: `Applied new selector: ${note.newSelector}`,
          createdAt: now,
        };
        pushToast(
          prev.locale === "it"
            ? `Riparazione approvata: salvata v${nextNum}`
            : `Repair approved: saved v${nextNum}`,
          "success"
        );
        return {
          ...prev,
          repairsLast30d: prev.repairsLast30d + 1,
          robots: prev.robots.map((r) =>
            r.id === robotId
              ? {
                  ...r,
                  status: "healthy",
                  enabled: true,
                  activeVersionNumber: nextNum,
                  lastRepairAt: now,
                  versions: [
                    ...r.versions,
                    {
                      id: makeId("ver"),
                      versionNumber: nextNum,
                      createdAt: now,
                      createdBy: "user",
                      noteIt: `Approvata proposta self-repair: ${note.newSelector}`,
                      noteEn: `Approved self-repair proposal: ${note.newSelector}`,
                      steps: updatedSteps,
                    },
                  ],
                  repairNotes: r.repairNotes.map((n) =>
                    n.id === repairNoteId
                      ? { ...n, applied: true, resolved: true, toVersion: nextNum }
                      : n
                  ),
                }
              : r
          ),
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const createRobot: AppContextValue["createRobot"] = useCallback(
    (payload) => {
      const now = new Date().toISOString();
      const conn = state.connections.find((c) => c.id === payload.portalConnectionId);
      const robot: Robot = {
        id: makeId("rob"),
        name: payload.name,
        portalConnectionId: payload.portalConnectionId,
        portalName: conn?.name ?? "Portale",
        scheduleCron: payload.scheduleCron,
        scheduleLabelIt: payload.scheduleLabelIt,
        scheduleLabelEn: payload.scheduleLabelEn,
        enabled: Boolean(conn?.mandateAccepted),
        status: conn?.mandateAccepted ? "healthy" : "paused",
        activeVersionNumber: 1,
        expectedDocs: payload.expectedDocs,
        lastRunAt: now,
        lastRepairAt: null,
        versions: [
          {
            id: makeId("ver"),
            versionNumber: 1,
            createdAt: now,
            createdBy: "user",
            noteIt: "Versione iniziale creata dall'utente.",
            noteEn: "Initial version created by user.",
            steps: payload.steps,
          },
        ],
        runs: [],
        repairNotes: [],
      };

      const event: ActivityEvent = {
        id: makeId("act"),
        type: "robot",
        actor: "user",
        robotId: robot.id,
        robotName: robot.name,
        titleIt: "Nuovo robot creato",
        titleEn: "New robot created",
        detailIt: `${robot.portalName} · ${payload.steps.length} passi configurati`,
        detailEn: `${robot.portalName} · ${payload.steps.length} steps configured`,
        createdAt: now,
      };

      setState((prev) => ({
        ...prev,
        robots: [robot, ...prev.robots],
        activity: [event, ...prev.activity],
      }));

      pushToast(
        state.locale === "it"
          ? `Robot «${robot.name}» creato`
          : `Robot “${robot.name}” created`,
        "success"
      );

      return robot;
    },
    [state.connections, state.locale, pushToast]
  );

  const toggleMandate = useCallback(
    (connectionId: string) => {
      setState((prev) => {
        const conn = prev.connections.find((c) => c.id === connectionId);
        if (!conn) return prev;
        const nextVal = !conn.mandateAccepted;
        const now = new Date().toISOString();
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "mandate",
          actor: "user",
          titleIt: nextVal
            ? `Mandato scritto attivato: ${conn.name}`
            : `Mandato scritto revocato: ${conn.name}`,
          titleEn: nextVal
            ? `Written mandate accepted: ${conn.name}`
            : `Written mandate revoked: ${conn.name}`,
          detailIt: nextVal
            ? "I robot collegati sono autorizzati a operare sul portale."
            : "Tutti i robot collegati sono stati sospesi automaticamente.",
          detailEn: nextVal
            ? "Linked robots are authorized to access this portal."
            : "All linked robots were paused automatically.",
          createdAt: now,
        };
        pushToast(
          prev.locale === "it"
            ? nextVal
              ? "Mandato scritto confermato"
              : "Mandato revocato: robot sospesi"
            : nextVal
              ? "Written mandate confirmed"
              : "Mandate revoked: robots paused",
          nextVal ? "success" : "warn"
        );
        return {
          ...prev,
          connections: prev.connections.map((c) =>
            c.id === connectionId
              ? {
                  ...c,
                  mandateAccepted: nextVal,
                  mandateAcceptedAt: nextVal ? now.slice(0, 10) : null,
                }
              : c
          ),
          robots: nextVal
            ? prev.robots
            : prev.robots.map((r) =>
                r.portalConnectionId === connectionId
                  ? { ...r, enabled: false, status: "paused" }
                  : r
              ),
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const reconnectConnection = useCallback(
    (connectionId: string) => {
      setState((prev) => {
        const conn = prev.connections.find((c) => c.id === connectionId);
        if (!conn) return prev;
        const now = new Date().toISOString();
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "connection",
          actor: "user",
          titleIt: `Sessione ripristinata: ${conn.name}`,
          titleEn: `Session reconnected: ${conn.name}`,
          detailIt: "Nuovo stato sessione salvato cifrato (AES-256).",
          detailEn: "New session state encrypted and saved (AES-256).",
          createdAt: now,
        };
        pushToast(
          prev.locale === "it"
            ? `${conn.name} riconnesso`
            : `${conn.name} reconnected`,
          "success"
        );
        return {
          ...prev,
          connections: prev.connections.map((c) =>
            c.id === connectionId
              ? {
                  ...c,
                  status: "connected",
                  sessionMasked: "sid=••••••9a4e (cookie cifrato)",
                  lastVerifiedAt: now,
                }
              : c
          ),
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const addConnection: AppContextValue["addConnection"] = useCallback(
    (payload) => {
      const now = new Date().toISOString();
      const newConn: PortalConnection = {
        id: makeId("conn"),
        name: payload.name,
        portalUrl: payload.portalUrl,
        status: "connected",
        mandateAccepted: payload.mandateAccepted,
        mandateAcceptedAt: payload.mandateAccepted ? now.slice(0, 10) : null,
        credentialsStored: payload.credentialsStored,
        sessionMasked: "sid=••••••7b1f (cookie cifrato)",
        lastVerifiedAt: now,
      };
      const event: ActivityEvent = {
        id: makeId("act"),
        type: "connection",
        actor: "user",
        titleIt: `Nuovo portale collegato: ${newConn.name}`,
        titleEn: `New portal connected: ${newConn.name}`,
        detailIt: payload.mandateAccepted
          ? "Sessione cifrata AES-256 · Mandato attivo"
          : "In attesa di conferma mandato scritto",
        detailEn: payload.mandateAccepted
          ? "AES-256 encrypted session · Mandate active"
          : "Waiting for written mandate acceptance",
        createdAt: now,
      };
      setState((prev) => ({
        ...prev,
        connections: [newConn, ...prev.connections],
        activity: [event, ...prev.activity],
      }));
      pushToast(
        state.locale === "it"
          ? `${newConn.name} aggiunto`
          : `${newConn.name} added`,
        "success"
      );
    },
    [state.locale, pushToast]
  );

  const updateSettings: AppContextValue["updateSettings"] = useCallback(
    (patch) => {
      setState((prev) => {
        const event: ActivityEvent = {
          id: makeId("act"),
          type: "settings",
          actor: "user",
          titleIt: "Impostazioni salvate",
          titleEn: "Settings saved",
          detailIt: "Aggiornate preferenze di notifica o consegna documenti.",
          detailEn: "Updated notification or delivery preferences.",
          createdAt: new Date().toISOString(),
        };
        pushToast(
          prev.locale === "it" ? "Impostazioni salvate" : "Settings saved",
          "success"
        );
        return {
          ...prev,
          settings: { ...prev.settings, ...patch },
          activity: [event, ...prev.activity],
        };
      });
    },
    [pushToast]
  );

  const addUser: AppContextValue["addUser"] = useCallback(
    (user) => {
      setState((prev) => {
        pushToast(
          prev.locale === "it"
            ? `Utente ${user.email} aggiunto`
            : `User ${user.email} added`,
          "success"
        );
        return {
          ...prev,
          settings: {
            ...prev.settings,
            users: [...prev.settings.users, { ...user, id: makeId("u") }],
          },
        };
      });
    },
    [pushToast]
  );

  const removeUser = useCallback(
    (userId: string) => {
      setState((prev) => {
        pushToast(
          prev.locale === "it" ? "Utente rimosso" : "User removed",
          "info"
        );
        return {
          ...prev,
          settings: {
            ...prev.settings,
            users: prev.settings.users.filter((u) => u.id !== userId),
          },
        };
      });
    },
    [pushToast]
  );

  const switchAccount = useCallback(
    (accountId: "pmi" | "studio") => {
      const saved = readWorkspace(workspaceKey(accountId));
      const next = saved?.activeAccountId === accountId
        ? saved
        : accountId === "studio" ? STUDIO_APP_STATE : INITIAL_APP_STATE;
      setState((prev) => ({
        ...next,
        locale: prev.locale,
      }));
      pushToast(
        `${state.locale === "it" ? "Account attivo" : "Active account"}: ${next.settings.companyName}`,
        "info"
      );
    },
    [pushToast, state.locale]
  );

  const resetDemoData = useCallback(() => {
    const seed = state.activeAccountId === "studio" ? STUDIO_APP_STATE : INITIAL_APP_STATE;
    setState({ ...seed, locale: state.locale });
    pushToast(state.locale === "it" ? "Dati demo ripristinati" : "Demo data reset", "info");
  }, [pushToast, state.activeAccountId, state.locale]);

  const updateNotifyRules = useCallback(
    (patch: Partial<NotifyRules>) => {
      setState((prev) => ({
        ...prev,
        notifyRules: { ...(prev.notifyRules ?? DEFAULT_NOTIFY_RULES), ...patch },
      }));
      pushToast(
        state.locale === "it" ? "Preferenza notifica aggiornata" : "Notification rule updated",
        "success"
      );
    },
    [pushToast, state.locale]
  );

  const retryWebhookLog = useCallback(
    (logId: string) => {
      setState((prev) => {
        const logs =
          prev.webhookLogs ??
          (prev.activeAccountId === "studio" ? DEFAULT_STUDIO_WEBHOOK_LOGS : DEFAULT_WEBHOOK_LOGS);
        return {
          ...prev,
          webhookLogs: logs.map((l) =>
            l.id === logId
              ? {
                  ...l,
                  status: 200,
                  time: new Date().toLocaleTimeString(prev.locale === "it" ? "it-IT" : "en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                }
              : l
          ),
        };
      });
      pushToast(
        state.locale === "it" ? "Webhook reinviato (HTTP 200)" : "Webhook retried (HTTP 200)",
        "success"
      );
    },
    [pushToast, state.locale]
  );

  const markDocResent = useCallback(
    (docId: string, fileName: string) => {
      setState((prev) => {
        const existing = prev.resentDocIds ?? [];
        return {
          ...prev,
          resentDocIds: existing.includes(docId) ? existing : [...existing, docId],
        };
      });
      pushToast(
        state.locale === "it"
          ? `Documento reinviato: ${fileName}`
          : `Document resent: ${fileName}`,
        "success"
      );
    },
    [pushToast, state.locale]
  );

  const addClient = useCallback(
    (client: Omit<ClientRecord, "id">) => {
      const nextClient: ClientRecord = { ...client, id: makeId("cli") };
      setState((prev) => {
        const base =
          prev.clients ??
          (prev.activeAccountId === "studio" ? DEFAULT_STUDIO_CLIENTS : []);
        return { ...prev, clients: [nextClient, ...base] };
      });
      pushToast(
        state.locale === "it"
          ? `Cliente «${client.name}» aggiunto`
          : `Client “${client.name}” added`,
        "success"
      );
    },
    [pushToast, state.locale]
  );

  const updateClient = useCallback(
    (clientId: string, patch: Partial<Omit<ClientRecord, "id">>) => {
      setState((prev) => {
        const base =
          prev.clients ??
          (prev.activeAccountId === "studio" ? DEFAULT_STUDIO_CLIENTS : []);
        return {
          ...prev,
          clients: base.map((c) => (c.id === clientId ? { ...c, ...patch } : c)),
        };
      });
      pushToast(
        state.locale === "it" ? "Anagrafica cliente aggiornata" : "Client record updated",
        "success"
      );
    },
    [pushToast, state.locale]
  );

  const removeClient = useCallback(
    (clientId: string) => {
      setState((prev) => {
        const base =
          prev.clients ??
          (prev.activeAccountId === "studio" ? DEFAULT_STUDIO_CLIENTS : []);
        return { ...prev, clients: base.filter((c) => c.id !== clientId) };
      });
      pushToast(
        state.locale === "it" ? "Cliente rimosso" : "Client removed",
        "info"
      );
    },
    [pushToast, state.locale]
  );

  const updateUserProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => {
        const acct =
          DEMO_ACCOUNTS.find((a) => a.id === prev.activeAccountId) ?? DEMO_ACCOUNTS[0];
        const current: UserProfile = prev.userProfile ?? {
          name: acct.name,
          email: acct.email,
          phone: "+39 340 0000000",
          timezone: "Europe/Rome",
        };
        return { ...prev, userProfile: { ...current, ...patch } };
      });
      pushToast(
        state.locale === "it" ? "Profilo salvato" : "Profile saved",
        "success"
      );
    },
    [pushToast, state.locale]
  );

  return (
    <AppContext.Provider
      value={{
        ready: hydrated,
        state,
        toasts,
        dismissToast,
        notify: pushToast,
        setLocale,
        toggleRobotEnabled,
        runRobotNow,
        rollbackRobotVersion,
        addRobotStep,
        updateRobotStep,
        deleteRobotStep,
        moveRobotStep,
        approveRepairProposal,
        testDelivery,
        createRobot,
        toggleMandate,
        reconnectConnection,
        addConnection,
        updateSettings,
        updateNotifyRules,
        retryWebhookLog,
        markDocResent,
        addClient,
        updateClient,
        removeClient,
        updateUserProfile,
        addUser,
        removeUser,
        switchAccount,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
