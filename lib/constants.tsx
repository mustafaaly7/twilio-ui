export type CallStatusEvent = {
  callSid: string
  callStatus: "initiated" | "ringing" | "answered" | "completed" | string
  from?: string
  to?: string
  answeredBy?: string
  timestamp?: string
  callDuration?: number | string
}

export type CallSummary = {
  callSid: string
  offeringType: "services" | "products" | "unknown" | string
  stageEndedAt: string
  turnsCompleted: number
  noInputCount: number
  gatherRetries: number
  lowConfidenceReprompts: number
  modelSkips: number
  modelCalls: number
  modelErrors: number
  modelLatencyAvgMs: number
  modelLatencyMaxMs: number
  kbLookups: number
  kbHits: number
  kbMisses: number
  kbLookupAvgMs: number
  tokenUsage: Record<string, number>
  callStateLifetimeMs: number
  completedStatusDurationSeconds?: number
  startedAt?: string
  completedAt?: string
}

export const CALL_STATUS_EVENTS: CallStatusEvent[] = [
  {
    callSid: "CA1a2b3c4d5e6f",
    callStatus: "initiated",
    from: "+15556667777",
    to: "+15554443333",
    timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    callSid: "CA1a2b3c4d5e6f",
    callStatus: "ringing",
    timestamp: new Date(Date.now() - 1000 * 60 * 9.5).toISOString(),
  },
  {
    callSid: "CA1a2b3c4d5e6f",
    callStatus: "answered",
    answeredBy: "human",
    timestamp: new Date(Date.now() - 1000 * 60 * 9.4).toISOString(),
  },
  {
    callSid: "CA1a2b3c4d5e6f",
    callStatus: "completed",
    callDuration: 600,
    timestamp: new Date(Date.now() - 1000 * 60 * 0.5).toISOString(),
  },
  {
    callSid: "CAb7c8d9e0f1g2",
    callStatus: "initiated",
    from: "+15559998888",
    to: "+15550001111",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    callSid: "CAb7c8d9e0f1g2",
    callStatus: "answered",
    answeredBy: "machine",
    timestamp: new Date(Date.now() - 1000 * 60 * 29.5).toISOString(),
  },
  {
    callSid: "CAzzxxccvvbbnn",
    callStatus: "initiated",
    from: "+15557770000",
    to: "+15553339999",
    timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
  },
  {
    callSid: "CAzzxxccvvbbnn",
    callStatus: "failed",
    timestamp: new Date(Date.now() - 1000 * 60 * 49.5).toISOString(),
  },
]

export const CALL_SUMMARIES: CallSummary[] = [
  {
    callSid: "CA1a2b3c4d5e6f",
    offeringType: "services",
    stageEndedAt: "close",
    turnsCompleted: 6,
    noInputCount: 0,
    gatherRetries: 1,
    lowConfidenceReprompts: 0,
    modelSkips: 0,
    modelCalls: 5,
    modelErrors: 0,
    modelLatencyAvgMs: 450,
    modelLatencyMaxMs: 1200,
    kbLookups: 4,
    kbHits: 3,
    kbMisses: 1,
    kbLookupAvgMs: 120,
    tokenUsage: { input: 3200, output: 2100, total: 5300 },
    callStateLifetimeMs: 1000 * 60 * 9,
    completedStatusDurationSeconds: 600,
    startedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    completedAt: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
  },
  {
    callSid: "CAb7c8d9e0f1g2",
    offeringType: "products",
    stageEndedAt: "qualification",
    turnsCompleted: 3,
    noInputCount: 1,
    gatherRetries: 2,
    lowConfidenceReprompts: 1,
    modelSkips: 1,
    modelCalls: 2,
    modelErrors: 0,
    modelLatencyAvgMs: 520,
    modelLatencyMaxMs: 980,
    kbLookups: 2,
    kbHits: 1,
    kbMisses: 1,
    kbLookupAvgMs: 140,
    tokenUsage: { input: 1800, output: 900, total: 2700 },
    callStateLifetimeMs: 1000 * 60 * 12,
    startedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
]

export const CALL_CONCLUSIONS: Record<string, string> = {
  CA1a2b3c4d5e6f:
    "Lead expressed interest in cybersecurity services; booked demo for next week.",
  CAb7c8d9e0f1g2:
    "Qualification in progress; requested product details and pricing.",
  CAzzxxccvvbbnn:
    "Call failed; no connection established.",
}

