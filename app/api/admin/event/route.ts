import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { broadcast } from "@/lib/eventBus";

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

  const updatedState =
    await prisma.eventState.update({
      where: {
        id: 1,
      },
      data: body,
    });

  broadcast(updatedState);

  return Response.json({
    success: true,
    event: updatedState,
  });
}