import { prisma } from "@/lib/prisma";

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

  return Response.json({
    correct,
  });
}