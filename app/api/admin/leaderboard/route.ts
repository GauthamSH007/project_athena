import { prisma } from "@/lib/prisma";

export async function GET() {
  const teams = await prisma.team.findMany({
    include: {
      progress: true,
      sessions: true,
    },
  });

  const leaderboard = teams
    .map((team) => ({
      id: team.id,
      displayName: team.displayName,
      username: team.username,

      highestUnlocked:
        team.progress?.highestUnlocked ?? 1,

      currentPuzzle:
        team.progress?.currentPuzzle ?? 1,

      finished:
        team.progress?.finished ?? false,

      finishTime:
        team.progress?.finishTime ?? null,

      lastSeen:
        team.sessions.length
          ? team.sessions[0].lastSeen
          : null,
    }))
    .sort((a, b) => {
      if (
        a.highestUnlocked !==
        b.highestUnlocked
      ) {
        return (
          b.highestUnlocked -
          a.highestUnlocked
        );
      }

      if (
        a.finished &&
        b.finished &&
        a.finishTime &&
        b.finishTime
      ) {
        return (
          a.finishTime.getTime() -
          b.finishTime.getTime()
        );
      }

      if (!a.lastSeen) return 1;
      if (!b.lastSeen) return -1;

      return (
        b.lastSeen.getTime() -
        a.lastSeen.getTime()
      );
    });

  return Response.json(leaderboard);
}