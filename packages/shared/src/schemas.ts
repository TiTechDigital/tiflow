import { z } from "zod";

export const StepActionSchema = z.enum([
  "goto",
  "click",
  "fill",
  "waitFor",
  "download",
  "extractTable",
]);

export type StepAction = z.infer<typeof StepActionSchema>;

export const RobotStepSchema = z.object({
  id: z.string().min(1),
  action: StepActionSchema,
  primarySelector: z.string().min(1),
  fallbackSelectors: z.array(z.string().min(1)).default([]),
  intent: z.string().min(3),
  expectedState: z.string().min(1),
  value: z.string().optional(),
  timeoutMs: z.number().int().positive().max(60_000).default(5_000),
});

export type RobotStep = z.infer<typeof RobotStepSchema>;

export const OutputCheckRuleSchema = z.object({
  minDocuments: z.number().int().min(0).default(1),
  expectedDocCount: z.number().int().min(0).optional(),
  maxDeviationRatio: z.number().min(0).max(1).default(0.5),
  requiredColumns: z.array(z.string().min(1)).default([]),
});

export type OutputCheckRule = z.infer<typeof OutputCheckRuleSchema>;

export const RepairProposalSchema = z.object({
  newSelector: z.string().min(1),
  fallbackSelectors: z.array(z.string().min(1)).default([]),
  explanationIt: z.string().min(5),
  explanationEn: z.string().min(5),
  confidence: z.number().min(0).max(1),
  dismissBannerSelector: z.string().min(1).optional(),
});

export type RepairProposal = z.infer<typeof RepairProposalSchema>;

export const RobotStatusSchema = z.enum([
  "healthy",
  "repairing",
  "paused",
  "needs_attention",
]);

export type RobotStatus = z.infer<typeof RobotStatusSchema>;

export const DeliveryTypeSchema = z.enum(["folder", "email", "webhook"]);
export type DeliveryType = z.infer<typeof DeliveryTypeSchema>;

export const CreateConnectionInputSchema = z.object({
  name: z.string().min(2).max(120),
  portalUrl: z.string().url(),
  mandateAccepted: z.boolean(),
  sessionState: z.record(z.string(), z.unknown()).optional(),
  credentials: z
    .object({
      username: z.string().min(1),
      password: z.string().min(1),
    })
    .optional(),
});

export type CreateConnectionInput = z.infer<typeof CreateConnectionInputSchema>;

export const CreateRobotInputSchema = z.object({
  name: z.string().min(2).max(120),
  portalConnectionId: z.string().min(1),
  scheduleCron: z.string().min(5).max(64).default("0 7 * * *"),
  steps: z.array(RobotStepSchema).min(1),
  outputCheck: OutputCheckRuleSchema.default({}),
});

export type CreateRobotInput = z.infer<typeof CreateRobotInputSchema>;

export const UpdateSettingsInputSchema = z.object({
  companyName: z.string().min(2).max(120).optional(),
  notificationEmail: z.string().email().optional(),
  deliveryType: DeliveryTypeSchema.optional(),
  deliveryConfig: z.record(z.string(), z.string()).optional(),
});

export type UpdateSettingsInput = z.infer<typeof UpdateSettingsInputSchema>;

export const REPAIR_CONFIDENCE_THRESHOLD = 0.8;
