import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { CONFIG } from "@/lib/config";
import { broadcastLeaderboard } from "@/lib/leaderboard";
import { broadcastSystemStatus } from "@/lib/systemStatus";
import { normalizeUsername } from "@/lib/utils/normalize";

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const teams = await prisma.team.findMany({
    select: {
      id: true,
      displayName: true,
      username: true,
      progress: {
        select: {
          highestUnlocked: true,
          currentPuzzle: true,
          finished: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
  });

  return Response.json(teams);
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const teamNames = body.teamNames;

  if (!Array.isArray(teamNames) || teamNames.some((name) => typeof name !== "string")) {
    return Response.json(
      { error: "teamNames must be an array of names." },
      { status: 400 }
    );
  }

  const names = teamNames
    .map((name) => name.trim())
    .filter(Boolean);

  if (!names.length) {
    return Response.json({ error: "At least one team name is required." }, { status: 400 });
  }

  const password = await bcrypt.hash(CONFIG.DEFAULT_TEAM_PASSWORD, 10);
  const created: string[] = [];
  const skipped: Array<{ name: string; reason: string }> = [];
  const requestedUsernames = new Set<string>();

  for (const displayName of names) {
    const username = normalizeUsername(displayName);

    if (!username) {
      skipped.push({ name: displayName, reason: "Name must contain letters or numbers." });
      continue;
    }

    if (requestedUsernames.has(username)) {
      skipped.push({ name: displayName, reason: "Duplicate name in this upload." });
      continue;
    }

    requestedUsernames.add(username);

    const existing = await prisma.team.findUnique({
      where: { username },
      select: { id: true },
    });

    if (existing) {
      skipped.push({ name: displayName, reason: "Username already exists." });
      continue;
    }

    await prisma.$transaction(async (tx) => {
      const team = await tx.team.create({
        data: {
          displayName,
          username,
          password,
        },
      });

      await tx.teamProgress.create({
        data: { teamId: team.id },
      });
    });

    created.push(displayName);
  }

  if (created.length) {
    await broadcastLeaderboard();
    await broadcastSystemStatus();
  }

  return Response.json({ created, skipped }, { status: 201 });
}
