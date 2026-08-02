import { prisma } from "@/lib/prisma";

export async function GET() {

  const event = await prisma.eventState.findUnique({
    where: {
      id: 1,
    },
  });
  

  if (!event) {
    return Response.json(
      {
        error: "Event state not found",
      },
      {
        status: 404,
      }
    );
  }
  

  return Response.json({
    isLive: event.isLive,
    isPaused: event.isPaused,
    ended: event.ended,
    announcement: event.announcement,
  });

}