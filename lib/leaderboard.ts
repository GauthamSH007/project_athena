import { prisma } from "@/lib/prisma";

type Listener = (data: string) => void;

const listeners = new Set<Listener>();

export type LeaderboardEntry = {
  id: number;
  displayName: string;
  username: string;
  highestUnlocked: number;
  currentPuzzle: number;
  finished: boolean;
  finishTime: string | null;
  lastSeen: string | null;
};

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const teams = await prisma.team.findMany({
    include: {
      progress: true,
      sessions: {
        orderBy: { lastSeen: "desc" },
        select: { lastSeen: true },
        take: 1,
      },
    },
  });

  return teams
    .map((team) => ({
      id: team.id,
      displayName: team.displayName,
      username: team.username,
      highestUnlocked: team.progress?.highestUnlocked ?? 1,
      currentPuzzle: team.progress?.currentPuzzle ?? 1,
      finished: team.progress?.finished ?? false,
      finishTime: team.progress?.finishTime?.toISOString() ?? null,
      lastSeen: team.sessions[0]?.lastSeen.toISOString() ?? null,
    }))
    .sort((a, b) => {
      if (a.highestUnlocked !== b.highestUnlocked) {
        return b.highestUnlocked - a.highestUnlocked;
      }

      if (a.finished && b.finished && a.finishTime && b.finishTime) {
        return a.finishTime.localeCompare(b.finishTime);
      }

      if (!a.lastSeen) return 1;
      if (!b.lastSeen) return -1;

      return b.lastSeen.localeCompare(a.lastSeen);
    });
}

export function subscribeToLeaderboard(listener: Listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export async function broadcastLeaderboard() {
  const message = `data: ${JSON.stringify(await getLeaderboard())}\n\n`;

  for (const listener of listeners) {
    listener(message);
  }
}
