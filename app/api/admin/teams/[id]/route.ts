import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { broadcastLeaderboard } from "@/lib/leaderboard";
import { prisma } from "@/lib/prisma";
import { broadcastSystemStatus } from "@/lib/systemStatus";

type Context = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, { params }: Context) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const teamId = Number(id);

  if (!Number.isInteger(teamId) || teamId < 1) {
    return Response.json({ error: "Invalid team ID." }, { status: 400 });
  }

  const team = await prisma.team.findUnique({
    where: { id: teamId },
    select: { id: true },
  });

  if (!team) {
    return Response.json({ error: "Team not found." }, { status: 404 });
  }

  await prisma.team.delete({ where: { id: team.id } });
  await broadcastLeaderboard();
  await broadcastSystemStatus();

  return Response.json({ success: true });
}
