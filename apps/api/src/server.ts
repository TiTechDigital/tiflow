import cors from "cors";
import express, { type Request, type Response } from "express";
import { randomUUID } from "node:crypto";
import {
  CreateConnectionInputSchema,
  CreateRobotInputSchema,
  encryptJson,
  UpdateSettingsInputSchema,
  type DeliveryType,
  type OutputCheckRule,
  type RobotStatus,
  type RobotStep,
} from "@tiflow/shared";
import { z } from "zod";

const DEV_KEY = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

interface StoredConnection {
  id: string;
  name: string;
  portalUrl: string;
  status: "connected" | "expired" | "needs_2fa";
  mandateAccepted: boolean;
  mandateAcceptedAt: string | null;
  encryptedSessionState: string | null;
  encryptedCredentials: string | null;
  lastVerifiedAt: string;
}

interface StoredRobot {
  id: string;
  name: string;
  portalConnectionId: string;
  scheduleCron: string;
  enabled: boolean;
  status: RobotStatus;
  activeVersionNumber: number;
  outputCheck: OutputCheckRule;
  lastRunAt: string | null;
  lastRepairAt: string | null;
  versions: Array<{
    versionNumber: number;
    steps: RobotStep[];
    createdBy: "user" | "self_repair";
    createdAt: string;
  }>;
}

interface StoredAuditLog {
  id: string;
  actor: "system" | "robot" | "user";
  robotId?: string;
  action: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export function createApiApp(options: { encryptionKey?: string } = {}) {
  const encryptionKey =
    options.encryptionKey ?? process.env.TIFLOW_ENCRYPTION_KEY ?? DEV_KEY;

  const app = express();
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:3000" }));
  app.use(express.json({ limit: "2mb" }));

  // Clean in-memory store for MVP smoke testing; swap with Prisma client in Postgres mode.
  const connections = new Map<string, StoredConnection>();
  const robots = new Map<string, StoredRobot>();
  const auditLogs: StoredAuditLog[] = [];
  let settings: {
    companyName: string;
    notificationEmail: string;
    deliveryType: DeliveryType;
    deliveryConfig: Record<string, string>;
  } = {
    companyName: "Caseificio Piemonte Srl",
    notificationEmail: "amministrazione@caseificiopiemonte.it",
    deliveryType: "folder",
    deliveryConfig: { path: "./storage/deliveries" },
  };

  function logAudit(
    actor: StoredAuditLog["actor"],
    action: string,
    details: Record<string, unknown>,
    robotId?: string
  ) {
    auditLogs.unshift({
      id: randomUUID(),
      actor,
      robotId,
      action,
      details,
      createdAt: new Date().toISOString(),
    });
  }

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "tiflow-api" });
  });

  // --- Connections ---
  app.get("/api/connections", (_req, res) => {
    const safeList = Array.from(connections.values()).map((c) => ({
      id: c.id,
      name: c.name,
      portalUrl: c.portalUrl,
      status: c.status,
      mandateAccepted: c.mandateAccepted,
      mandateAcceptedAt: c.mandateAcceptedAt,
      hasSession: c.encryptedSessionState !== null,
      credentialsStored: c.encryptedCredentials !== null,
      lastVerifiedAt: c.lastVerifiedAt,
    }));
    res.json({ connections: safeList });
  });

  app.post("/api/connections", (req: Request, res: Response) => {
    const parsed = CreateConnectionInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid connection payload", issues: parsed.error.issues });
      return;
    }

    const now = new Date().toISOString();
    const id = randomUUID();
    const conn: StoredConnection = {
      id,
      name: parsed.data.name,
      portalUrl: parsed.data.portalUrl,
      status: "connected",
      mandateAccepted: parsed.data.mandateAccepted,
      mandateAcceptedAt: parsed.data.mandateAccepted ? now : null,
      encryptedSessionState: parsed.data.sessionState
        ? encryptJson(parsed.data.sessionState, encryptionKey)
        : null,
      encryptedCredentials: parsed.data.credentials
        ? encryptJson(parsed.data.credentials, encryptionKey)
        : null,
      lastVerifiedAt: now,
    };

    connections.set(id, conn);
    logAudit("user", "connection.created", {
      name: conn.name,
      mandateAccepted: conn.mandateAccepted,
      credentialsStored: conn.encryptedCredentials !== null,
    });

    res.status(201).json({
      id: conn.id,
      name: conn.name,
      portalUrl: conn.portalUrl,
      status: conn.status,
      mandateAccepted: conn.mandateAccepted,
      hasSession: conn.encryptedSessionState !== null,
      credentialsStored: conn.encryptedCredentials !== null,
    });
  });

  app.patch("/api/connections/:id/mandate", (req, res) => {
    const conn = connections.get(req.params.id);
    if (!conn) {
      res.status(404).json({ error: "Connection not found" });
      return;
    }
    const parsed = z.object({ mandateAccepted: z.boolean() }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "mandateAccepted boolean is required" });
      return;
    }

    conn.mandateAccepted = parsed.data.mandateAccepted;
    conn.mandateAcceptedAt = parsed.data.mandateAccepted
      ? new Date().toISOString()
      : null;

    if (!conn.mandateAccepted) {
      for (const robot of robots.values()) {
        if (robot.portalConnectionId === conn.id) {
          robot.enabled = false;
          robot.status = "paused";
        }
      }
    }

    logAudit("user", "connection.mandate_updated", {
      connectionId: conn.id,
      mandateAccepted: conn.mandateAccepted,
    });
    res.json({ ok: true, mandateAccepted: conn.mandateAccepted });
  });

  // --- Robots ---
  app.get("/api/robots", (_req, res) => {
    res.json({ robots: Array.from(robots.values()) });
  });

  app.post("/api/robots", (req, res) => {
    const parsed = CreateRobotInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid robot payload", issues: parsed.error.issues });
      return;
    }

    const conn = connections.get(parsed.data.portalConnectionId);
    if (!conn) {
      res.status(404).json({ error: "Portal connection not found" });
      return;
    }

    const now = new Date().toISOString();
    const id = randomUUID();
    const robot: StoredRobot = {
      id,
      name: parsed.data.name,
      portalConnectionId: conn.id,
      scheduleCron: parsed.data.scheduleCron,
      enabled: conn.mandateAccepted,
      status: conn.mandateAccepted ? "healthy" : "paused",
      activeVersionNumber: 1,
      outputCheck: parsed.data.outputCheck,
      lastRunAt: null,
      lastRepairAt: null,
      versions: [
        {
          versionNumber: 1,
          steps: parsed.data.steps,
          createdBy: "user",
          createdAt: now,
        },
      ],
    };

    robots.set(id, robot);
    logAudit("user", "robot.created", { name: robot.name }, id);
    res.status(201).json(robot);
  });

  app.post("/api/robots/:id/run", (req, res) => {
    const robot = robots.get(req.params.id);
    if (!robot) {
      res.status(404).json({ error: "Robot not found" });
      return;
    }
    const conn = connections.get(robot.portalConnectionId);
    if (!conn || !conn.mandateAccepted) {
      res.status(403).json({
        error: "Written mandate is required before running any robot",
      });
      return;
    }

    const runId = randomUUID();
    robot.lastRunAt = new Date().toISOString();
    logAudit("user", "robot.run_queued", { runId }, robot.id);
    res.status(202).json({ queued: true, robotId: robot.id, runId });
  });

  app.post("/api/robots/:id/rollback", (req, res) => {
    const robot = robots.get(req.params.id);
    if (!robot) {
      res.status(404).json({ error: "Robot not found" });
      return;
    }
    const parsed = z.object({ versionNumber: z.number().int().positive() }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid versionNumber" });
      return;
    }
    const exists = robot.versions.some((v) => v.versionNumber === parsed.data.versionNumber);
    if (!exists) {
      res.status(404).json({ error: "Version not found" });
      return;
    }

    robot.activeVersionNumber = parsed.data.versionNumber;
    robot.status = "healthy";
    logAudit("user", "robot.rollback", { versionNumber: parsed.data.versionNumber }, robot.id);
    res.json({ ok: true, activeVersionNumber: robot.activeVersionNumber });
  });

  // --- Activity / Audit log ---
  app.get("/api/activity", (_req, res) => {
    res.json({ activity: auditLogs });
  });

  // --- Workspace Settings ---
  app.get("/api/settings", (_req, res) => {
    res.json(settings);
  });

  app.patch("/api/settings", (req, res) => {
    const parsed = UpdateSettingsInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid settings payload", issues: parsed.error.issues });
      return;
    }
    settings = { ...settings, ...parsed.data };
    logAudit("user", "settings.updated", { deliveryType: settings.deliveryType });
    res.json(settings);
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.API_PORT ?? 4000);
  const app = createApiApp();
  app.listen(port, () => {
    console.log(`[tiflow-api] listening on http://localhost:${port}`);
  });
}
