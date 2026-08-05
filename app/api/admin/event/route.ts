import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { broadcast } from "@/lib/eventBus";
import { broadcastSystemStatus } from "@/lib/systemStatus";

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const state = await prisma.eventState.findUnique({
    where: {
      id: 1,
    },
  });

  return Response.json(state);
}

export async function POST(
  request: Request
) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const currentState = await prisma.eventState.findUnique({ where: { id: 1 } });

  if (!currentState) {
    return Response.json({ error: "Event state not found" }, { status: 404 });
  }

  const now = new Date();
  const data: {
    isLive?: boolean;
    isPaused?: boolean;
    ended?: boolean;
    announcement?: string | null;
    startedAt?: Date;
    activeSince?: Date | null;
    elapsedSeconds?: number;
  } = {};

  if (typeof body.announcement === "string" || body.announcement === null) {
    data.announcement = body.announcement;
  }

  const isStarting =
    body.isLive === true &&
    body.isPaused === false &&
    body.ended === false &&
    (!currentState.isLive || currentState.ended);
  const isEnding = body.ended === true && !currentState.ended;
  const isPausing = body.isPaused === true && currentState.isLive && !currentState.isPaused;
  const isResuming = body.isPaused === false && currentState.isLive && currentState.isPaused && !body.ended;
  const currentElapsed = currentState.elapsedSeconds + (
    currentState.activeSince
      ? Math.max(0, Math.floor((now.getTime() - currentState.activeSince.getTime()) / 1000))
      : 0
  );

  if (isStarting) {
    Object.assign(data, {
      isLive: true,
      isPaused: false,
      ended: false,
      startedAt: now,
      activeSince: now,
      elapsedSeconds: 0,
    });
  } else if (isEnding) {
    Object.assign(data, {
      isLive: false,
      isPaused: false,
      ended: true,
      activeSince: null,
      elapsedSeconds: currentElapsed,
    });
  } else if (isPausing) {
    Object.assign(data, {
      isPaused: true,
      activeSince: null,
      elapsedSeconds: currentElapsed,
    });
  } else if (isResuming) {
    Object.assign(data, { isPaused: false, activeSince: now });
  }

  const updatedState = await prisma.eventState.update({
    where: { id: 1 },
    data,
  });

  broadcast(updatedState);
  await broadcastSystemStatus();

  return Response.json({
    success: true,
    event: updatedState,
  });
}
