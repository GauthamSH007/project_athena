export const CONFIG = {
  SESSION_COOKIE: "ghost_protocol_session",

  SESSION_DURATION_HOURS: 12,

  TOTAL_PUZZLES: 8,

  DEFAULT_TEAM_PASSWORD:
    process.env.TEAM_DEFAULT_PASSWORD ??
    "gp123",
} as const;