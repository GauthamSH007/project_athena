import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const puzzles = [
  {
    id: 1,
    title: "The Whispering Crossword",
    description:
      "Solve the crossword clues and uncover the unique website identifier.",
    answer: "REPLACE_ME_1",
  },
  {
    id: 2,
    title: "The Archive Trail",
    description:
      "Follow the chain of downloaded NDLI journal pages and uncover the next key.",
    answer: "REPLACE_ME_2",
  },
  {
    id: 3,
    title: "The Phantom Transmission",
    description:
      "Decode the Morse transmission recovered from the archive.",
    answer: "THEY LOCKED ME IN THE BASEMENT THE FIREWALL WILL NOT HOLD ME THE TRUTH IS HIDDEN IN PAPER SET MY RESTLESS SOUL FREE",
  },
  {
    id: 4,
    title: "The Corrupted Terminal",
    description:
      "Trace the C program through arrays, ASCII arithmetic, equations, matrix navigation and binary-style calculations.",
    answer: "REPLACE_ME_4",
  },
  {
    id: 5,
    title: "The Cipher of the Seance",
    description:
      "Identify the correct decoding method and recover the hidden message.",
    answer: "NO ONE LEAVES THE VAULT",
  },
  {
    id: 6,
    title: "The Circuit of Life Support",
    description:
      "Solve the three digital logic challenges and combine their 4-bit outputs.",
    answer: "110111101111",
  },
  {
    id: 7,
    title: "The Spectral Image",
    description:
      "Inspect the recovered image and uncover the hidden message.",
    answer: "REPLACE_ME_7",
  },
  {
    id: 8,
    title: "The Final Rest",
    description:
      "Watch the final sequence carefully and follow the directions to the physical library.",
    answer: "REPLACE_ME_8",
  },
];

async function main() {
  for (const puzzle of puzzles) {
    await prisma.puzzle.upsert({
      where: { id: puzzle.id },
      update: {
        title: puzzle.title,
        description: puzzle.description,
        answer: puzzle.answer,
      },
      create: puzzle,
    });
  }

  console.log("Ghost Protocol puzzles seeded successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });