import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {

  const existing =
    await prisma.eventState.findUnique({
      where: { id: 1 },
    });

  if (!existing) {

    await prisma.eventState.create({
      data: {
        id: 1,
      },
    });

  }

}

main()
  .then(() => {
    console.log("Event initialized.");
  })
  .finally(async () => {
    await prisma.$disconnect();
  });