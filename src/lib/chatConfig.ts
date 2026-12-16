export const CHAT_LIMITS = {
  maxMessageLength: 500,
  maxHistoryMessages: 10,
  maxHistoryItemLength: 800,
  maxOutputTokens: 450,
  rateLimitWindowMs: 60_000,
  rateLimitMaxRequests: 15,
  leadLimitWindowMs: 3_600_000,
  leadLimitMaxRequests: 3,
} as const;
