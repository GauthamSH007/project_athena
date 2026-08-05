import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { broadcastLeaderboard } from "@/lib/leaderboard";
import { broadcastSystemStatus } from "@/lib/systemStatus";

export async function POST(request: Request) {

  const admin = await getCurrentAdmin();
  
  if (!admin) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
  const { teamId } = await request.json();

  if (!teamId) {
    return Response.json(
      { error: "Missing teamId" },
      { status: 400 }
    );
  }

  await prisma.teamProgress.update({
    where: {
      teamId,
    },
    data: {
      highestUnlocked: 1,
      currentPuzzle: 1,
      finished: false,
      finishTime: null,
    },
  });

  await prisma.session.deleteMany({
    where: {
      teamId,
    },
  });

  await broadcastLeaderboard();
  await broadcastSystemStatus();

  return Response.json({
    success: true,
  });
}
