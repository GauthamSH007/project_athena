import { prisma } from "@/lib/prisma";
import { CONFIG } from "@/lib/config";
import { getLeaderboard } from "@/lib/leaderboard";

const TOTAL_PUZZLES = CONFIG.TOTAL_PUZZLES;

type Listener = (message: string) => void;

const listeners = new Set<Listener>();

export type SystemStatusSnapshot = {
  status: {
    totalPuzzles: number;
    totalTeams: number;
    finishedTeams: number;
    totalUnlocked: number;
    progressPercentage: number;
    event: {
      label: "ACTIVE" | "WAITING" | "ENDED";
      startedAt: string | null;
      elapsedSeconds: number;
    };
  };
  teams: Array<{
    id: number;
    name: string;
    currentPuzzle: number;
    finished: boolean;
  }>;
  puzzleDistribution: Array<{ puzzle: number; teamCount: number }>;
  leaderboard: Array<{ id: number; name: string; finished: boolean }>;
  recentActivity: Array<{
    id: number;
    teamName: string;
    description: string;
    occurredAt: string;
  }>;
};

export async function getSystemStatus(): Promise<SystemStatusSnapshot> {
  const [totalTeams, finishedTeams, teams, event, leaderboard] = await Promise.all([
    prisma.team.count(),
    prisma.teamProgress.count({ where: { finished: true } }),
    prisma.team.findMany({
      include: {
        progress: {
          select: {
            currentPuzzle: true,
            highestUnlocked: true,
            finished: true,
            updatedAt: true,
          },
        },
      },
      orderBy: { displayName: "asc" },
    }),
    prisma.eventState.findUnique({ where: { id: 1 } }),
    getLeaderboard(),
  ]);

  const totalUnlocked = teams.reduce(
    (sum, team) => sum + (team.progress?.highestUnlocked ?? 1),
    0
  );
  const activeElapsedSeconds =
    event?.activeSince === null || event?.activeSince === undefined
      ? 0
      : Math.max(0, Math.floor((Date.now() - event.activeSince.getTime()) / 1000));
  const elapsedSeconds = (event?.elapsedSeconds ?? 0) + activeElapsedSeconds;
  const eventLabel = event?.ended
    ? "ENDED"
    : event?.isLive && !event.isPaused
      ? "ACTIVE"
      : "WAITING";

  return {
    status: {
      totalPuzzles: TOTAL_PUZZLES,
      totalTeams,
      finishedTeams,
      totalUnlocked,
      progressPercentage:
        totalTeams === 0
          ? 0
          : Math.round((totalUnlocked / (totalTeams * TOTAL_PUZZLES)) * 100),
      event: {
        label: eventLabel,
        startedAt: event?.startedAt?.toISOString() ?? null,
        elapsedSeconds,
      },
    },
    teams: teams.map((team) => ({
      id: team.id,
      name: team.displayName,
      currentPuzzle: team.progress?.currentPuzzle ?? 1,
      finished: team.progress?.finished ?? false,
    })),
    puzzleDistribution: Array.from({ length: TOTAL_PUZZLES }, (_, index) => ({
      puzzle: index + 1,
      teamCount: teams.filter(
        (team) => (team.progress?.currentPuzzle ?? 1) === index + 1
      ).length,
    })),
    leaderboard: leaderboard.slice(0, 5).map((team) => ({
      id: team.id,
      name: team.displayName,
      finished: team.finished,
    })),
    recentActivity: teams
      .flatMap((team) => {
        if (!team.progress) return [];

        const description = team.progress.finished
          ? `${team.displayName} completed the archive`
          : `${team.displayName} restored Memory ${team.progress.highestUnlocked}`;

        return [{
          id: team.id,
          teamName: team.displayName,
          description,
          occurredAt: team.progress.updatedAt.toISOString(),
        }];
      })
      .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
      .slice(0, 5),
  };
}

export function subscribeToSystemStatus(listener: Listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export async function broadcastSystemStatus() {
  const message = `data: ${JSON.stringify(await getSystemStatus())}\n\n`;

  for (const listener of listeners) {
    listener(message);
  }
}
