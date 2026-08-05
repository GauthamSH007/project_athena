import { getCurrentTeam } from "@/lib/auth/getCurrentTeam";
import { CONFIG } from "@/lib/config";
import { broadcastLeaderboard } from "@/lib/leaderboard";
import { prisma } from "@/lib/prisma";
import { broadcastSystemStatus } from "@/lib/systemStatus";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  request: Request,
  { params }: Context
) {
  const { id } = await params;
  const puzzleId = Number(id);

  if (Number.isNaN(puzzleId)) {
    return Response.json(
      { error: "Invalid puzzle ID" },
      { status: 400 }
    );
  }

  const body = await request.json();
  const submittedAnswer = body.answer;

  if (typeof submittedAnswer !== "string") {
    return Response.json(
      { error: "Answer is required" },
      { status: 400 }
    );
  }

  const puzzle = await prisma.puzzle.findUnique({
    where: {
      id: puzzleId,
    },
    select: {
      answer: true,
    },
  });

  if (!puzzle) {
    return Response.json(
      { error: "Puzzle not found" },
      { status: 404 }
    );
  }

  const correct =
    submittedAnswer.trim().toUpperCase() ===
    puzzle.answer.trim().toUpperCase();

  if (!correct) {
    return Response.json({
        correct: false,
        message: "👽The spirit rejects your answer.",
    });
  }

  const team = await getCurrentTeam();

  if (!team) {
      return Response.json(
          {
              error: "Unauthorized",
          },
          {
              status: 401,
          }
      );
  }

  const progress =
    await prisma.teamProgress.findUnique({
        where: {
            teamId: team.id,
        },
    });

  if (!progress) {
    return Response.json(
        {
            error: "Progress not found",
        },
        {
            status: 404,
        }
    );
  }

  let highestUnlocked =
    progress.highestUnlocked;

  let currentPuzzle =
      progress.currentPuzzle;
  let newlyUnlocked = false;

  if (puzzleId === progress.highestUnlocked && puzzleId < CONFIG.TOTAL_PUZZLES) {

      highestUnlocked++;

      currentPuzzle++;
      newlyUnlocked = true;

      await prisma.teamProgress.update({

          where:{
              teamId:team.id,
          },

          data:{
              highestUnlocked,
              currentPuzzle,
          },

      });

      await broadcastLeaderboard();
      await broadcastSystemStatus();

  } else if (
      puzzleId === CONFIG.TOTAL_PUZZLES &&
      puzzleId === progress.highestUnlocked &&
      !progress.finished
  ) {
      await prisma.teamProgress.update({
        where: { teamId: team.id },
        data: {
          finished: true,
          finishTime: new Date(),
        },
      });

      newlyUnlocked = true;
      await broadcastLeaderboard();
      await broadcastSystemStatus();

  }

  return Response.json({
      correct: true,
      newlyUnlocked,
      progress: {
        highestUnlocked,
        currentPuzzle,
      },
  });
}
