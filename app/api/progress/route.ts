import { getCurrentTeam } from "@/lib/auth/getCurrentTeam";
import { prisma } from "@/lib/prisma";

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

  return Response.json(progress);
}

export async function POST(request: Request) {
  const team = await getCurrentTeam();

  if (!team) {
    return Response.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = await request.json();

  const progress = await prisma.teamProgress.update({
    where: {
      teamId: team.id,
    },
    data: {
      highestUnlocked: body.highestUnlocked,
      currentPuzzle: body.currentPuzzle,
      finished: body.finished,
      finishTime: body.finishTime,
    },
  });

  return Response.json(progress);
}