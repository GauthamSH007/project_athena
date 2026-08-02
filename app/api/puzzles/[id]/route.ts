import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { getCurrentTeam } from "@/lib/auth/getCurrentTeam";
import { prisma } from "@/lib/prisma";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: Context
) {
  const team = await getCurrentTeam();

  if (!team) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const puzzleId = Number(id);

  if (Number.isNaN(puzzleId)) {
    return Response.json(
      { error: "Invalid puzzle ID" },
      { status: 400 }
    );
  }

  const puzzle = await prisma.puzzle.findUnique({
    where: { id: puzzleId },
    select: {
      id: true,
      title: true,
      description: true,
    },
  });

  if (!puzzle) {
    return Response.json(
      { error: "Puzzle not found" },
      { status: 404 }
    );
  }

  return Response.json(puzzle);
}

export async function PUT(
  request: Request,
  { params }: Context
) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const puzzleId = Number(id);

  if (Number.isNaN(puzzleId)) {
    return Response.json(
      { error: "Invalid puzzle ID" },
      { status: 400 }
    );
  }

  const body = await request.json();

  const { title, description, answer } = body;

  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof answer !== "string"
  ) {
    return Response.json(
      { error: "Invalid puzzle data" },
      { status: 400 }
    );
  }

  const existingPuzzle = await prisma.puzzle.findUnique({
    where: { id: puzzleId },
  });

  if (!existingPuzzle) {
    return Response.json(
      { error: "Puzzle not found" },
      { status: 404 }
    );
  }

  const puzzle = await prisma.puzzle.update({
    where: { id: puzzleId },
    data: {
      title,
      description,
      answer,
    },
  });

  return Response.json({
    success: true,
    puzzle,
  });
}
