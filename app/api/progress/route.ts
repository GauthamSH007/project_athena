import { getCurrentTeam } from "@/lib/auth/getCurrentTeam";
import { prisma } from "@/lib/prisma";

const TOTAL_PUZZLES = 8;

export async function GET() {
  const team = await getCurrentTeam();

  if (!team) {
    return Response.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const progress = await prisma.teamProgress.findUnique({
    where: {
      teamId: team.id,
    },
  });

  const currentPuzzle =
    progress?.currentPuzzle ?? 1;

  const highestUnlocked =
    progress?.highestUnlocked ?? 1;

  const percentage =
      Math.round(
          (highestUnlocked / TOTAL_PUZZLES) * 100
      );

    return Response.json({
        currentPuzzle,
        highestUnlocked,
        totalPuzzles: TOTAL_PUZZLES,
        percentage,
        finished: progress?.finished ?? false,
    });

}