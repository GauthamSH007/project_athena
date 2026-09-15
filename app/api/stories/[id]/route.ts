import { readFile } from "node:fs/promises";
import path from "node:path";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: Context
) {
  const { id } = await params;
  const puzzleId = Number(id);

  if (!Number.isInteger(puzzleId) || puzzleId < 1 || puzzleId > 8) {
    return Response.json({ error: "Story not found" }, { status: 404 });
  }

  const storiesPath = path.join(process.cwd(), "data", "Stories.txt");
  const stories = await readFile(storiesPath, "utf8");
  const chapterPattern = new RegExp(
    `Chapter ${puzzleId}:\\s*([^\\n]+)\\n([\\s\\S]*?)(?=\\n\\s*(?:Chapter \\d+:|FINALE\\b)|$)`,
    "i"
  );
  const chapter = stories.match(chapterPattern);

  if (!chapter) {
    return Response.json({ error: "Story not found" }, { status: 404 });
  }

  const memoryMarker = new RegExp(`\\s*\\(for memory0?${puzzleId}\\)`, "i");

  return Response.json({
    title: `Chapter ${puzzleId}: ${chapter[1].replace(memoryMarker, "").trim()}`,
    content: chapter[2].replace(memoryMarker, "").trim(),
  });
}
