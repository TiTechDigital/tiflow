export type Locale = "it" | "en";

export type RobotStatus = "healthy" | "repairing" | "paused" | "needs_attention";

export type StepAction =
  | "goto"
  | "click"
  | "fill"
  | "waitFor"
  | "download"
  | "extractTable";

export interface RobotStep {
  id: string;
  action: StepAction;
  primarySelector: string;
  fallbackSelectors: string[];
  intent: string;
  expectedState: string;
  value?: string;
}

export interface RobotVersion {
  id: string;
  versionNumber: number;
  createdAt: string;
  createdBy: "user" | "self_repair";
  noteIt: string;
  noteEn: string;
  steps: RobotStep[];
}

export interface RunStepLog {
  stepId: string;
  action: StepAction;
  intent: string;
  status: "ok" | "repaired" | "failed" | "skipped";
  durationMs: number;
  selectorUsed: string;
  message?: string;
}

export interface RobotRun {
  id: string;
  robotId: string;
  versionNumber: number;
  status: "success" | "repaired" | "needs_attention" | "failed";
  startedAt: string;
  finishedAt: string;
  durationSec: number;
  documentsCollected: number;
  alarms: string[];
  stepLogs: RunStepLog[];
  hasFailureScreenshot?: boolean;
}

export interface RepairNote {
  id: string;
  robotId: string;
  runId: string;
  fromVersion: number;
  toVersion: number | null;
  confidence: number;
  applied: boolean;
  verifiedOnCount: number;
  oldSelector: string;
  newSelector: string;
  summaryIt: string;
  summaryEn: string;
  createdAt: string;
  resolved?: boolean;
}

export interface Robot {
  id: string;
  name: string;
  portalConnectionId: string;
  portalName: string;
  scheduleLabelIt: string;
  scheduleLabelEn: string;
  scheduleCron: string;
  enabled: boolean;
  status: RobotStatus;
  activeVersionNumber: number;
  expectedDocs: number;
  lastRunAt: string;
  lastRepairAt: string | null;
  versions: RobotVersion[];
  runs: RobotRun[];
  repairNotes: RepairNote[];
}

export type ConnectionStatus = "connected" | "expired" | "needs_2fa";

export interface PortalConnection {
  clientName?: string;
  id: string;
  name: string;
  portalUrl: string;
  status: ConnectionStatus;
  mandateAccepted: boolean;
  mandateAcceptedAt: string | null;
  credentialsStored: boolean;
  sessionMasked: string;
  lastVerifiedAt: string;
}

export interface ActivityEvent {
  id: string;
  type: "run" | "repair" | "pause" | "rollback" | "connection" | "mandate" | "robot" | "settings";
  actor: "system" | "robot" | "user";
  robotId?: string;
  robotName?: string;
  titleIt: string;
  titleEn: string;
  detailIt: string;
  detailEn: string;
  createdAt: string;
}

export interface WorkspaceUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "operator" | "viewer";
}

export type DeliveryType = "folder" | "email" | "webhook";

export interface WorkspaceSettings {
  companyName: string;
  notificationEmail: string;
  deliveryType: DeliveryType;
  deliveryFolderPath: string;
  deliveryEmail: string;
  deliveryWebhookUrl: string;
  users: WorkspaceUser[];
}

export interface DemoAccountProfile {
  id: "pmi" | "studio";
  name: string;
  email: string;
  role: "admin" | "operator" | "viewer";
  companyName: string;
  subtitleIt: string;
  subtitleEn: string;
  initials: string;
}

export interface NotifyRules {
  pause: boolean;
  repair: boolean;
  twofa: boolean;
  mandate: boolean;
}

export interface WebhookLog {
  id: string;
  status: number;
  time: string;
  robot: string;
  payload: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  vat: string;
  contactEmail: string;
  city: string;
  notes?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  timezone: string;
}

export interface AppState {
  locale: Locale;
  activeAccountId: "pmi" | "studio";
  robots: Robot[];
  connections: PortalConnection[];
  activity: ActivityEvent[];
  settings: WorkspaceSettings;
  runsToday: number;
  repairsLast30d: number;
  hoursSaved: number;
  notifyRules?: NotifyRules;
  webhookLogs?: WebhookLog[];
  resentDocIds?: string[];
  clients?: ClientRecord[];
  userProfile?: UserProfile;
}
