import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {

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

  return Response.json({
    success: true,
  });
}