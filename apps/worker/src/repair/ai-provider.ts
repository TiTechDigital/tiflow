import {
  maskHtmlForAi,
  RepairProposalSchema,
  type RepairProposal,
  type RobotStep,
} from "@tiflow/shared";

export interface RepairRequest {
  step: RobotStep;
  oldSelector: string;
  alarm: string;
  maskedHtml: string;
  screenshotBase64?: string;
}

/**
 * Small swappable interface so Anthropic Claude can be replaced with any model
 * or offline demo cache without touching the self-repair engine.
 */
export interface AiRepairProvider {
  readonly name: string;
  proposeRepair(request: RepairRequest): Promise<RepairProposal>;
}

/**
 * Anthropic Claude API implementation using native fetch (zero SDK bloat).
 * Strictly validates the model's JSON response with Zod.
 */
export class AnthropicRepairProvider implements AiRepairProvider {
  readonly name = "anthropic";
  private readonly apiKey: string;
  private readonly model: string;

  constructor(params: { apiKey: string; model?: string }) {
    this.apiKey = params.apiKey;
    this.model = params.model ?? "claude-sonnet-4-20250514";
  }

  async proposeRepair(request: RepairRequest): Promise<RepairProposal> {
    if (!this.apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not configured");
    }

    const safeHtml = maskHtmlForAi(request.maskedHtml);
    const userText = [
      `A web automation step broke because the portal layout changed.`,
      `Step action: ${request.step.action}`,
      `Step intent: ${request.step.intent}`,
      `Old selector: ${request.oldSelector}`,
      `Expected state afterwards: ${request.step.expectedState}`,
      `Alarm: ${request.alarm}`,
      `Cleaned, PII-masked HTML snippet:`,
      safeHtml,
      `Respond ONLY with valid JSON matching: {"newSelector": string, "fallbackSelectors": string[], "explanationIt": string, "explanationEn": string, "confidence": number (0..1), "dismissBannerSelector"?: string}`,
    ].join("\n\n");

    const content: Array<Record<string, unknown>> = [{ type: "text", text: userText }];
    if (request.screenshotBase64) {
      content.push({
        type: "image",
        source: {
          type: "base64",
          media_type: "image/png",
          data: request.screenshotBase64,
        },
      });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: this.model,
        max_tokens: 600,
        temperature: 0,
        messages: [{ role: "user", content }],
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Anthropic API error (${response.status}): ${body.slice(0, 300)}`);
    }

    const data = (await response.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const rawText = data.content?.find((c) => c.type === "text")?.text ?? "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Anthropic response did not contain a JSON object");
    }

    const parsedJson: unknown = JSON.parse(jsonMatch[0]);
    return RepairProposalSchema.parse(parsedJson);
  }
}

/**
 * Offline deterministic fallback for stage demos (enabled via DEMO_AI_CACHE=true).
 * Recognizes the SuperMercati Demo v1 -> v2 mutation safely without internet access.
 */
export class CachedDemoRepairProvider implements AiRepairProvider {
  readonly name = "demo-cache";

  async proposeRepair(request: RepairRequest): Promise<RepairProposal> {
    if (
      request.maskedHtml.includes("data-nav=\"doc-contabili\"") ||
      request.maskedHtml.includes("Documenti contabili")
    ) {
      return RepairProposalSchema.parse({
        newSelector: 'nav a[data-nav="doc-contabili"]',
        fallbackSelectors: ['a:has-text("Documenti contabili")'],
        explanationIt:
          "Il portale ha rinominato «Note di credito» in «Documenti contabili» e aggiunto un banner cookie.",
        explanationEn:
          "The portal renamed ‘Note di credito’ to ‘Documenti contabili’ and added a cookie banner.",
        confidence: 0.94,
        dismissBannerSelector: "#accept-cookies",
      });
    }

    return RepairProposalSchema.parse({
      newSelector: request.oldSelector,
      fallbackSelectors: [],
      explanationIt:
        "Modifica non riconosciuta con certezza nel cache demo: robot messo in pausa per sicurezza.",
      explanationEn:
        "Change not confidently recognized in demo cache: robot paused for safety.",
      confidence: 0.45,
    });
  }
}

export function createAiRepairProviderFromEnv(env = process.env): AiRepairProvider {
  if (env.DEMO_AI_CACHE === "true" || !env.ANTHROPIC_API_KEY) {
    return new CachedDemoRepairProvider();
  }
  return new AnthropicRepairProvider({
    apiKey: env.ANTHROPIC_API_KEY,
    model: env.ANTHROPIC_MODEL,
  });
}
