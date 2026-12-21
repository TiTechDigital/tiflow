import type { RobotStep } from "@tiflow/shared";

/**
 * Minimal browser abstraction so step execution can run against real Playwright
 * in production AND a lightweight HTTP/DOM driver in unit/CI tests without a browser binary.
 */
export interface StepDriver {
  goto(url: string): Promise<void>;
  click(selector: string, timeoutMs: number): Promise<void>;
  fill(selector: string, value: string, timeoutMs: number): Promise<void>;
  waitFor(selector: string, timeoutMs: number): Promise<void>;
  download(selector: string, timeoutMs: number): Promise<string[]>;
  extractTable(selector: string, timeoutMs: number): Promise<{ columns: string[]; rowCount: number }>;
  hasExpectedState(expectedState: string): Promise<boolean>;
  snapshotMaskedHtml(): Promise<string>;
}

export interface StepExecutionLog {
  stepId: string;
  action: RobotStep["action"];
  intent: string;
  selectorUsed: string;
  status: "ok" | "failed";
  durationMs: number;
  error?: string;
}

export interface StepRunResult {
  passed: boolean;
  failedStep?: RobotStep;
  failedSelector?: string;
  alarm?: string;
  logs: StepExecutionLog[];
  collectedFiles: string[];
  extractedColumns: string[];
}

/**
 * Executes a single step using the primary selector first, then each fallback selector.
 * Verifies the expected state afterwards (Page Check — Layer 1 alarm).
 */
export async function executeStepWithFallbacks(
  driver: StepDriver,
  step: RobotStep
): Promise<{
  ok: boolean;
  selectorUsed: string;
  files: string[];
  columns: string[];
  error?: string;
}> {
  const candidates = [step.primarySelector, ...step.fallbackSelectors];
  let lastError = "No selector matched";

  for (const selector of candidates) {
    try {
      let files: string[] = [];
      let columns: string[] = [];

      switch (step.action) {
        case "goto":
          await driver.goto(selector);
          break;
        case "click":
          await driver.click(selector, step.timeoutMs);
          break;
        case "fill":
          await driver.fill(selector, step.value ?? "", step.timeoutMs);
          break;
        case "waitFor":
          await driver.waitFor(selector, step.timeoutMs);
          break;
        case "download":
          files = await driver.download(selector, step.timeoutMs);
          break;
        case "extractTable": {
          const table = await driver.extractTable(selector, step.timeoutMs);
          columns = table.columns;
          break;
        }
      }

      const stateOk = await driver.hasExpectedState(step.expectedState);
      if (!stateOk) {
        lastError = `Page check failed after ${step.action} (${selector}): expected state "${step.expectedState}" not present.`;
        continue;
      }

      return { ok: true, selectorUsed: selector, files, columns };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  return { ok: false, selectorUsed: step.primarySelector, files: [], columns: [], error: lastError };
}

/**
 * Runs a full sequence of robot steps deterministically (zero AI calls).
 * In dryRun mode, steps execute for validation only without triggering external delivery.
 */
export async function runRobotSteps(
  driver: StepDriver,
  steps: RobotStep[],
  options: { dryRun?: boolean } = {}
): Promise<StepRunResult> {
  const logs: StepExecutionLog[] = [];
  const collectedFiles: string[] = [];
  let extractedColumns: string[] = [];

  for (const step of steps) {
    const start = Date.now();
    const res = await executeStepWithFallbacks(driver, step);
    const durationMs = Date.now() - start;

    if (!res.ok) {
      logs.push({
        stepId: step.id,
        action: step.action,
        intent: step.intent,
        selectorUsed: res.selectorUsed,
        status: "failed",
        durationMs,
        error: res.error,
      });
      return {
        passed: false,
        failedStep: step,
        failedSelector: step.primarySelector,
        alarm: res.error ?? `Step "${step.intent}" failed`,
        logs,
        collectedFiles: options.dryRun ? [] : collectedFiles,
        extractedColumns,
      };
    }

    collectedFiles.push(...res.files);
    if (res.columns.length > 0) {
      extractedColumns = res.columns;
    }

    logs.push({
      stepId: step.id,
      action: step.action,
      intent: step.intent,
      selectorUsed: res.selectorUsed,
      status: "ok",
      durationMs,
    });
  }

  return {
    passed: true,
    logs,
    collectedFiles,
    extractedColumns,
  };
}
