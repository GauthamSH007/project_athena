import { prisma } from "@/lib/prisma";

export async function GET() {
  const teams = await prisma.team.findMany({
    include: {
      progress: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  return Response.json(teams);
}