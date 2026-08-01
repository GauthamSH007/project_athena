import "dotenv/config";

import fs from "node:fs/promises";
import path from "node:path";

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const archiveDirectory = path.join(
  process.cwd(),
  "public",
  "archive"
);

function getFileType(filename: string) {
  const extension = path.extname(filename).toLowerCase();

  if (extension === ".pdf") return "PDF";
  if (extension === ".docx") return "DOCX";
  if (extension === ".png") return "PNG";
  if (extension === ".jpg" || extension === ".jpeg") return "IMAGE";
  if (extension === ".mp3") return "AUDIO";
  if (extension === ".wav") return "AUDIO";

  return extension.replace(".", "").toUpperCase();
}

async function main() {
  const files = await fs.readdir(archiveDirectory);

  for (const filename of files) {
    const fullPath = path.join(archiveDirectory, filename);
    const stats = await fs.stat(fullPath);

    if (!stats.isFile()) {
      continue;
    }

    const existing = await prisma.archiveItem.findFirst({
      where: {
        filename,
      },
    });

    if (existing) {
      console.log(`Already registered: ${filename}`);
      continue;
    }

    const name = path
      .basename(filename, path.extname(filename))
      .replace(/[_-]+/g, " ")
      .trim();

    await prisma.archiveItem.create({
      data: {
        name,
        description: "Reference material for Ghost Protocol.",
        category: "General",
        filename,
        fileType: getFileType(filename),
      },
    });

    console.log(`Registered: ${filename}`);
  }

  console.log("Archive synchronization complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });