import { getCurrentTeam } from "@/lib/auth/getCurrentTeam";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const team = await getCurrentTeam();

  if (!team) {
    return Response.json({
      success: true,
      reset: false,
      message: "No active session to reset.",
    });
  }

  await prisma.teamProgress.deleteMany({
    where: {
      teamId: team.id,
    },
  });

  await prisma.teamProgress.create({
    data: {
      teamId: team.id,
      currentPuzzle: 1,
      highestUnlocked: 1,
      finished: false,
      finishTime: null,
    },
  });

  return Response.json({ success: true, reset: true });
}