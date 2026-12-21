import type { OutputCheckRule } from "@tiflow/shared";

export interface RunOutputSummary {
  documentCount: number;
  columns: string[];
}

export interface OutputCheckResult {
  passed: boolean;
  alarms: string[];
}

/**
 * Output check (Layer 2 alarm):
 * Detects silent breakages where selectors appear to click cleanly,
 * but the collected result is abnormal (e.g. 0 docs instead of ~14, missing columns).
 */
export function evaluateOutputChecks(
  rule: OutputCheckRule,
  output: RunOutputSummary
): OutputCheckResult {
  const alarms: string[] = [];

  if (output.documentCount < rule.minDocuments) {
    alarms.push(
      `Output check failed: collected ${output.documentCount} documents, minimum required is ${rule.minDocuments}.`
    );
  }

  if (rule.expectedDocCount !== undefined && rule.expectedDocCount > 0) {
    const deviation =
      Math.abs(output.documentCount - rule.expectedDocCount) /
      rule.expectedDocCount;
    if (deviation > rule.maxDeviationRatio) {
      alarms.push(
        `Output check anomaly: collected ${output.documentCount} documents vs baseline ~${rule.expectedDocCount} (deviation ${(deviation * 100).toFixed(0)}% > allowed ${(rule.maxDeviationRatio * 100).toFixed(0)}%).`
      );
    }
  }

  if (rule.requiredColumns.length > 0) {
    const normalized = new Set(
      output.columns.map((c) => c.trim().toLowerCase())
    );
    for (const col of rule.requiredColumns) {
      if (!normalized.has(col.trim().toLowerCase())) {
        alarms.push(`Output check failed: missing required column "${col}".`);
      }
    }
  }

  return {
    passed: alarms.length === 0,
    alarms,
  };
}
