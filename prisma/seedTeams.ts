import "dotenv/config";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import fs from "fs/promises";
import path from "path";
import { normalizeUsername } from "@/lib/utils/normalize";

const COMMON_PASSWORD = "gp123";

async function main() {
  const filePath = path.join(process.cwd(), "data", "teams.txt");

  const file = await fs.readFile(filePath, "utf8");

  const teams = file
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean);

  const hashedPassword = await bcrypt.hash(COMMON_PASSWORD, 10);

  for (const displayName of teams) {
    const username = normalizeUsername(displayName);

    const existing = await prisma.team.findUnique({
      where: {
        username,
      },
    });

    if (existing) {
      console.log(`Skipping ${displayName}`);
      continue;
    }

    const team = await prisma.team.create({
      data: {
        displayName,
        username,
        password: hashedPassword,
      },
    });

    await prisma.teamProgress.create({
      data: {
        teamId: team.id,
      },
    });

    console.log(`Created ${displayName}`);
  }

  console.log("Done!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });