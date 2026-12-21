import {
  formatRepairNote,
  maskHtmlForAi,
  REPAIR_CONFIDENCE_THRESHOLD,
  type OutputCheckRule,
  type RepairProposal,
  type RobotStep,
} from "@tiflow/shared";
import { evaluateOutputChecks } from "../engine/output-checks.js";
import { runRobotSteps, type StepDriver, type StepRunResult } from "../engine/step-runner.js";
import type { AiRepairProvider } from "./ai-provider.js";

export type RepairDecision =
  | {
      outcome: "applied";
      proposal: RepairProposal;
      updatedSteps: RobotStep[];
      dryRunResult: StepRunResult;
      summaryIt: string;
      summaryEn: string;
      verifiedOnCount: number;
    }
  | {
      outcome: "paused";
      proposal: RepairProposal;
      reason: string;
      summaryIt: string;
      summaryEn: string;
    };

/**
 * Self-repair orchestrator:
 * 1. Masks sensitive HTML/input fields before calling the AI model.
 * 2. Requests a structured JSON proposal (new selector + confidence 0..1).
 * 3. Validates the proposal in dry-run sandbox mode (never delivers real data).
 * 4. Re-runs output checks on the sandbox result.
 * 5. Policy: ONLY if confidence >= 0.80 AND dry-run + output checks pass -> apply.
 *    Otherwise -> pause robot and create a "needs attention" item.
 */
export async function attemptSelfRepair(params: {
  driver: StepDriver;
  provider: AiRepairProvider;
  steps: RobotStep[];
  failedStep: RobotStep;
  alarm: string;
  outputRule: OutputCheckRule;
  confidenceThreshold?: number;
  screenshotBase64?: string;
}): Promise<RepairDecision> {
  const threshold = params.confidenceThreshold ?? REPAIR_CONFIDENCE_THRESHOLD;

  // Step 1: Always scrub passwords and personal data before leaving our server.
  const rawHtml = await params.driver.snapshotMaskedHtml();
  const maskedHtml = maskHtmlForAi(rawHtml);

  // Step 2: Ask the swappable AI provider for a structured repair proposal.
  const proposal = await params.provider.proposeRepair({
    step: params.failedStep,
    oldSelector: params.failedStep.primarySelector,
    alarm: params.alarm,
    maskedHtml,
    screenshotBase64: params.screenshotBase64,
  });

  // Step 3: Build candidate updated step list (preserving old selector as fallback).
  const candidateSteps: RobotStep[] = params.steps.map((step) => {
    if (step.id !== params.failedStep.id) return step;
    const fallbacks = Array.from(
      new Set([...proposal.fallbackSelectors, step.primarySelector])
    );
    return {
      ...step,
      primarySelector: proposal.newSelector,
      fallbackSelectors: fallbacks,
    };
  });

  // Short-circuit before running sandbox if AI confidence is below policy threshold.
  if (proposal.confidence < threshold) {
    const note = formatRepairNote({
      proposal,
      applied: false,
      verifiedOnCount: 0,
      oldSelector: params.failedStep.primarySelector,
    });
    return {
      outcome: "paused",
      proposal,
      reason: `Confidence ${proposal.confidence.toFixed(2)} is below required threshold ${threshold.toFixed(2)}`,
      ...note,
    };
  }

  // Step 4: Sandbox dry-run — execute candidate steps without delivering any files.
  const dryRunResult = await runRobotSteps(params.driver, candidateSteps, {
    dryRun: true,
  });

  if (!dryRunResult.passed) {
    const note = formatRepairNote({
      proposal,
      applied: false,
      verifiedOnCount: 0,
      oldSelector: params.failedStep.primarySelector,
    });
    return {
      outcome: "paused",
      proposal,
      reason: `Sandbox dry-run failed: ${dryRunResult.alarm ?? "unknown error"}`,
      ...note,
    };
  }

  // Step 5: Re-verify output checks (e.g. expected document count / required columns).
  const verifiedCount = dryRunResult.collectedFiles.length;
  const outputCheck = evaluateOutputChecks(params.outputRule, {
    documentCount: verifiedCount,
    columns: dryRunResult.extractedColumns,
  });

  if (!outputCheck.passed) {
    const note = formatRepairNote({
      proposal,
      applied: false,
      verifiedOnCount: verifiedCount,
      oldSelector: params.failedStep.primarySelector,
    });
    return {
      outcome: "paused",
      proposal,
      reason: `Sandbox output check failed: ${outputCheck.alarms.join(" | ")}`,
      ...note,
    };
  }

  const note = formatRepairNote({
    proposal,
    applied: true,
    verifiedOnCount: verifiedCount,
    oldSelector: params.failedStep.primarySelector,
  });

  return {
    outcome: "applied",
    proposal,
    updatedSteps: candidateSteps,
    dryRunResult,
    verifiedOnCount: verifiedCount,
    ...note,
  };
}
