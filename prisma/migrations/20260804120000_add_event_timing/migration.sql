-- Preserve accurate elapsed event time across pauses, resumes, and dashboard refreshes.
ALTER TABLE "EventState" ADD COLUMN "startedAt" DATETIME;
ALTER TABLE "EventState" ADD COLUMN "activeSince" DATETIME;
ALTER TABLE "EventState" ADD COLUMN "elapsedSeconds" INTEGER NOT NULL DEFAULT 0;
