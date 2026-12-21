import test from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import type { RobotStep } from "@tiflow/shared";
import { createDemoPortalApp } from "@tiflow/demo-portal";
import { evaluateOutputChecks } from "../src/engine/output-checks.js";
import { runRobotSteps, type StepDriver } from "../src/engine/step-runner.js";
import { CachedDemoRepairProvider, type AiRepairProvider } from "../src/repair/ai-provider.js";
import { attemptSelfRepair } from "../src/repair/self-repair.js";

function createFakeDriver(params: {
  availableSelectors: Set<string>;
  html: string;
  files?: string[];
  columns?: string[];
}): StepDriver {
  return {
    async goto() {},
    async click(selector) {
      if (!params.availableSelectors.has(selector)) {
        throw new Error(`Selector not found: ${selector}`);
      }
    },
    async fill(selector) {
      if (!params.availableSelectors.has(selector)) {
        throw new Error(`Selector not found: ${selector}`);
      }
    },
    async waitFor(selector) {
      if (!params.availableSelectors.has(selector)) {
        throw new Error(`Selector not found: ${selector}`);
      }
    },
    async download(selector) {
      if (!params.availableSelectors.has(selector)) {
        throw new Error(`Download button not found: ${selector}`);
      }
      return params.files ?? ["nc-1.pdf", "nc-2.pdf", "nc-3.pdf"];
    },
    async extractTable() {
      return { columns: params.columns ?? ["Numero", "Data", "Importo"], rowCount: 3 };
    },
    async hasExpectedState() {
      return true;
    },
    async snapshotMaskedHtml() {
      return params.html;
    },
  };
}

test("output checks pass normal results and flag anomalies", () => {
  const ok = evaluateOutputChecks(
    { minDocuments: 1, expectedDocCount: 14, maxDeviationRatio: 0.5, requiredColumns: ["Numero", "Importo"] },
    { documentCount: 12, columns: ["numero", "Data", "importo"] }
  );
  assert.equal(ok.passed, true);
  assert.equal(ok.alarms.length, 0);

  const zeroDocs = evaluateOutputChecks(
    { minDocuments: 1, expectedDocCount: 14, maxDeviationRatio: 0.5, requiredColumns: ["Importo"] },
    { documentCount: 0, columns: ["Numero"] }
  );
  assert.equal(zeroDocs.passed, false);
  assert.ok(zeroDocs.alarms.some((a) => a.includes("minimum required")));
  assert.ok(zeroDocs.alarms.some((a) => a.includes('missing required column "Importo"')));
});

test("step runner resolves fallback selectors deterministically", async () => {
  const driver = createFakeDriver({
    availableSelectors: new Set(["a.new-link", "button.export"]),
    html: "<nav><a class='new-link'>Docs</a></nav>",
    files: ["a.pdf", "b.pdf"],
  });

  const steps: RobotStep[] = [
    {
      id: "s1",
      action: "click",
      primarySelector: "a.old-link",
      fallbackSelectors: ["a.new-link"],
      intent: "Apri elenco documenti",
      expectedState: "table",
      timeoutMs: 1000,
    },
    {
      id: "s2",
      action: "download",
      primarySelector: "button.export",
      fallbackSelectors: [],
      intent: "Scarica PDF",
      expectedState: "pdf",
      timeoutMs: 1000,
    },
  ];

  const result = await runRobotSteps(driver, steps);
  assert.equal(result.passed, true);
  assert.equal(result.logs[0]?.selectorUsed, "a.new-link");
  assert.deepEqual(result.collectedFiles, ["a.pdf", "b.pdf"]);
});

test("self-repair policy applies high-confidence verified fix", async () => {
  const driver = createFakeDriver({
    availableSelectors: new Set(['nav a[data-nav="doc-contabili"]', "button.download-pdf"]),
    html: '<input type="password" value="my-secret" /><nav><a data-nav="doc-contabili">Documenti contabili</a></nav>',
    files: ["nc-1.pdf", "nc-2.pdf", "nc-3.pdf"],
  });

  const steps: RobotStep[] = [
    {
      id: "s1",
      action: "click",
      primarySelector: 'nav a:has-text("Note di credito")',
      fallbackSelectors: [],
      intent: "Apri lista note di credito",
      expectedState: "table.documents-list",
      timeoutMs: 1000,
    },
    {
      id: "s2",
      action: "download",
      primarySelector: "button.download-pdf",
      fallbackSelectors: [],
      intent: "Scarica PDF",
      expectedState: "pdf",
      timeoutMs: 1000,
    },
  ];

  const decision = await attemptSelfRepair({
    driver,
    provider: new CachedDemoRepairProvider(),
    steps,
    failedStep: steps[0]!,
    alarm: "Selector missing",
    outputRule: { minDocuments: 3, maxDeviationRatio: 0.5, requiredColumns: [] },
  });

  assert.equal(decision.outcome, "applied");
  if (decision.outcome === "applied") {
    assert.equal(decision.proposal.confidence, 0.94);
    assert.equal(decision.updatedSteps[0]?.primarySelector, 'nav a[data-nav="doc-contabili"]');
    assert.equal(decision.verifiedOnCount, 3);
    assert.ok(decision.summaryIt.includes("Documenti contabili"));
    assert.ok(decision.summaryEn.includes("Documenti contabili"));
  }
});

test("self-repair policy pauses when confidence is below 0.80", async () => {
  const lowConfProvider: AiRepairProvider = {
    name: "mock-low",
    async proposeRepair() {
      return {
        newSelector: "div.maybe-button",
        fallbackSelectors: [],
        explanationIt: "Cambio ambiguo.",
        explanationEn: "Ambiguous change.",
        confidence: 0.62,
      };
    },
  };

  const driver = createFakeDriver({
    availableSelectors: new Set(["div.maybe-button"]),
    html: "<div>changed</div>",
  });

  const step: RobotStep = {
    id: "s1",
    action: "click",
    primarySelector: "a.old",
    fallbackSelectors: [],
    intent: "Apri report",
    expectedState: "table",
    timeoutMs: 1000,
  };

  const decision = await attemptSelfRepair({
    driver,
    provider: lowConfProvider,
    steps: [step],
    failedStep: step,
    alarm: "Selector missing",
    outputRule: { minDocuments: 1, maxDeviationRatio: 0.5, requiredColumns: [] },
  });

  assert.equal(decision.outcome, "paused");
  assert.ok(decision.reason.includes("0.62"));
});

test("self-repair policy pauses even at high confidence if dry-run fails", async () => {
  const badSelectorProvider: AiRepairProvider = {
    name: "mock-wrong",
    async proposeRepair() {
      return {
        newSelector: "a.nonexistent",
        fallbackSelectors: [],
        explanationIt: "Tentativo errato.",
        explanationEn: "Wrong guess.",
        confidence: 0.95,
      };
    },
  };

  const driver = createFakeDriver({
    availableSelectors: new Set([]),
    html: "<div>portal</div>",
  });

  const step: RobotStep = {
    id: "s1",
    action: "click",
    primarySelector: "a.old",
    fallbackSelectors: [],
    intent: "Apri report",
    expectedState: "table",
    timeoutMs: 1000,
  };

  const decision = await attemptSelfRepair({
    driver,
    provider: badSelectorProvider,
    steps: [step],
    failedStep: step,
    alarm: "Selector missing",
    outputRule: { minDocuments: 1, maxDeviationRatio: 0.5, requiredColumns: [] },
  });

  assert.equal(decision.outcome, "paused");
  assert.ok(decision.reason.includes("dry-run failed"));
});

test("E2E demo: v1 succeeds, switch to v2 breaks classic, Tiflow self-repairs and collects all docs", async () => {
  const app = createDemoPortalApp();
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // Login to demo portal
    const loginRes = await fetch(`${baseUrl}/login`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: "email=fornitore%40caseificio.it&password=demo2026",
      redirect: "manual",
    });
    const cookie = loginRes.headers.get("set-cookie")?.split(";")[0] ?? "";
    assert.ok(cookie.startsWith("demo_sid="));

    let currentHtml = "";
    const httpDriver: StepDriver = {
      async goto(url) {
        const res = await fetch(url, { headers: { cookie } });
        currentHtml = await res.text();
      },
      async click(selector) {
        if (!currentHtml.includes('data-nav="note-credito"') && selector.includes("Note di credito")) {
          throw new Error(`Selector not found: ${selector}`);
        }
        if (selector.includes("doc-contabili") && currentHtml.includes('data-nav="doc-contabili"')) {
          const res = await fetch(`${baseUrl}/documenti-contabili`, { headers: { cookie } });
          currentHtml = await res.text();
          return;
        }
        if (selector.includes("Note di credito") && currentHtml.includes("Note di credito")) {
          const res = await fetch(`${baseUrl}/note-credito`, { headers: { cookie } });
          currentHtml = await res.text();
          return;
        }
        throw new Error(`Selector not found: ${selector}`);
      },
      async fill() {},
      async waitFor() {},
      async download() {
        const matches = Array.from(currentHtml.matchAll(/data-download-pdf="([^"]+)"/g));
        return matches.map((m) => `${m[1]}.pdf`);
      },
      async extractTable() {
        return { columns: ["Numero", "Data", "Tipo", "Importo"], rowCount: 5 };
      },
      async hasExpectedState() {
        return true;
      },
      async snapshotMaskedHtml() {
        return currentHtml;
      },
    };

    const v1Steps: RobotStep[] = [
      {
        id: "step-goto",
        action: "goto",
        primarySelector: `${baseUrl}/`,
        fallbackSelectors: [],
        intent: "Apri dashboard fornitore",
        expectedState: "nav",
        timeoutMs: 3000,
      },
      {
        id: "step-menu",
        action: "click",
        primarySelector: 'nav a:has-text("Note di credito")',
        fallbackSelectors: [],
        intent: "Apri elenco note di credito",
        expectedState: "table",
        timeoutMs: 3000,
      },
      {
        id: "step-dl",
        action: "download",
        primarySelector: "a.download-pdf",
        fallbackSelectors: [],
        intent: "Scarica tutti i PDF",
        expectedState: "pdf",
        timeoutMs: 3000,
      },
    ];

    // 1. Run on v1 -> healthy, 5 real PDFs
    const v1Run = await runRobotSteps(httpDriver, v1Steps);
    assert.equal(v1Run.passed, true);
    assert.equal(v1Run.collectedFiles.length, 5);

    // Verify a downloaded PDF starts with %PDF-1.4
    const pdfRes = await fetch(`${baseUrl}/documents/nc-0418.pdf`, { headers: { cookie } });
    const pdfText = await pdfRes.text();
    assert.ok(pdfText.startsWith("%PDF-1.4"));

    // 2. Flip demo portal to v2 (renames menu -> Documenti contabili, adds cookie banner, row menu)
    await fetch(`${baseUrl}/admin/layout`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ layoutVersion: "v2" }),
    });

    // 3. Classic fixed-selector robot fails on v2
    const classicV2Run = await runRobotSteps(httpDriver, v1Steps);
    assert.equal(classicV2Run.passed, false);
    assert.equal(classicV2Run.failedStep?.id, "step-menu");

    // 4. Tiflow self-repair detects change, validates in dry-run, saves v2 & succeeds
    const decision = await attemptSelfRepair({
      driver: httpDriver,
      provider: new CachedDemoRepairProvider(),
      steps: v1Steps,
      failedStep: classicV2Run.failedStep!,
      alarm: classicV2Run.alarm ?? "Selector missing",
      outputRule: { minDocuments: 5, expectedDocCount: 5, maxDeviationRatio: 0.2, requiredColumns: [] },
    });

    assert.equal(decision.outcome, "applied");
    if (decision.outcome === "applied") {
      assert.equal(decision.verifiedOnCount, 5);
      const finalRun = await runRobotSteps(httpDriver, decision.updatedSteps);
      assert.equal(finalRun.passed, true);
      assert.equal(finalRun.collectedFiles.length, 5);
    }
  } finally {
    server.close();
  }
});
