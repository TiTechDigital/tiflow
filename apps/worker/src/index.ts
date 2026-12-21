import { Worker } from "bullmq";
import { Redis } from "ioredis";
import { z } from "zod";

const RunJobSchema = z.object({
  robotId: z.string().min(1),
  runId: z.string().min(1),
  triggeredBy: z.enum(["schedule", "manual"]).default("manual"),
});

export function startWorker() {
  const redisUrl = process.env.REDIS_URL ?? "redis://localhost:6379";
  const connection = new Redis(redisUrl, { maxRetriesPerRequest: null });

  const worker = new Worker(
    "tiflow-runs",
    async (job) => {
      const parsed = RunJobSchema.parse(job.data);
      console.log(
        `[worker] processing job ${job.id} for robot=${parsed.robotId} run=${parsed.runId} (${parsed.triggeredBy})`
      );
      return { ok: true, robotId: parsed.robotId, runId: parsed.runId };
    },
    { connection, concurrency: 3 }
  );

  worker.on("failed", (job, err) => {
    console.error(`[worker] job ${job?.id ?? "unknown"} failed:`, err.message);
  });

  console.log(`[worker] listening on queue "tiflow-runs" (${redisUrl})`);
  return worker;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  startWorker();
}
