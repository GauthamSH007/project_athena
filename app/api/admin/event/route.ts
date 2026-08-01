import { prisma } from "@/lib/prisma";

export async function GET() {

  const state =
    await prisma.eventState.findUnique({
      where: {
        id: 1,
      },
    });

  return Response.json(state);

}

export async function POST(
  request: Request
) {

  const body = await request.json();

  await prisma.eventState.update({

    where: {
      id: 1,
    },

    data: body,

  });

  return Response.json({
    success: true,
  });

}