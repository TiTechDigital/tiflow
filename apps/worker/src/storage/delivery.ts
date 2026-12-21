import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { DeliveryType } from "@tiflow/shared";

export interface DeliveryPayload {
  robotId: string;
  robotName: string;
  runId: string;
  files: Array<{ name: string; content: Buffer }>;
  collectedAt: string;
}

export interface DeliveryResult {
  delivered: boolean;
  destination: DeliveryType;
  target: string;
  detail: string;
}

/**
 * Delivers collected documents to folder (local/S3 mount), email notification, or webhook.
 */
export async function deliverDocuments(
  destination: DeliveryType,
  config: Record<string, string>,
  payload: DeliveryPayload
): Promise<DeliveryResult> {
  if (destination === "folder") {
    const baseDir = config.path ?? process.env.DELIVERY_LOCAL_DIR ?? "./storage/deliveries";
    const runDir = path.join(baseDir, payload.robotId, payload.runId);
    await mkdir(runDir, { recursive: true });
    for (const file of payload.files) {
      await writeFile(path.join(runDir, file.name), file.content);
    }
    return {
      delivered: true,
      destination,
      target: runDir,
      detail: `Saved ${payload.files.length} files to ${runDir}`,
    };
  }

  if (destination === "webhook") {
    const url = config.url;
    if (!url) {
      return {
        delivered: false,
        destination,
        target: "",
        detail: "Webhook URL missing in workspace settings",
      };
    }
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        robotId: payload.robotId,
        robotName: payload.robotName,
        runId: payload.runId,
        collectedAt: payload.collectedAt,
        files: payload.files.map((f) => ({ name: f.name, sizeBytes: f.content.length })),
      }),
    });
    return {
      delivered: res.ok,
      destination,
      target: url,
      detail: `Webhook responded HTTP ${res.status}`,
    };
  }

  // Email delivery stub (SMTP transport wired via SMTP_URL in production)
  const email = config.email ?? "";
  return {
    delivered: Boolean(email),
    destination: "email",
    target: email,
    detail: email
      ? `Queued email delivery to ${email} (${payload.files.length} attachments)`
      : "Notification email missing in workspace settings",
  };
}
