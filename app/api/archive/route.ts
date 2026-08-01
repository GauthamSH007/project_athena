import { prisma } from "@/lib/prisma";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import {
  COOKIE_NAME,
  isValidAdminToken,
} from "@/lib/admin-auth";

export async function GET() {
  const archives = await prisma.archiveItem.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return Response.json(archives);
}

export async function POST(request: Request) {
    const cookieStore = await cookies();

    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!isValidAdminToken(token)) {
    return Response.json(
        { error: "Unauthorized." },
        { status: 401 }
        );
    }
  try {
    const formData = await request.formData();

    const file = formData.get("file");
    const name = formData.get("name");
    const description = formData.get("description");
    const category = formData.get("category");
    const keywords = formData.get("keywords");

    if (!(file instanceof File)) {
      return Response.json(
        { error: "A file is required." },
        { status: 400 }
      );
    }

    if (
      typeof name !== "string" ||
      typeof description !== "string" ||
      typeof category !== "string" ||
      typeof keywords !== "string"
    ) {
      return Response.json(
        { error: "Invalid archive metadata." },
        { status: 400 }
      );
    }

    const originalName = file.name;
    const extension = path.extname(originalName);

    const safeBaseName = path
      .basename(originalName, extension)
      .replace(/[^a-zA-Z0-9_-]/g, "_");

    const safeFilename = `${Date.now()}-${safeBaseName}${extension}`;

    const archiveDirectory = path.join(
      process.cwd(),
      "public",
      "archive"
    );

    await fs.mkdir(archiveDirectory, {
      recursive: true,
    });

    const filePath = path.join(
      archiveDirectory,
      safeFilename
    );

    const buffer = Buffer.from(await file.arrayBuffer());

    await fs.writeFile(filePath, buffer);

    const fileType =
      extension.replace(".", "").toUpperCase() || "FILE";

    const archive = await prisma.archiveItem.create({
      data: {
        name,
        description,
        category,
        keywords,
        filename: safeFilename,
        fileType,
      },
    });

    return Response.json(
      {
        success: true,
        archive,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Archive upload failed:", error);

    return Response.json(
      { error: "Failed to upload archive." },
      { status: 500 }
    );
  }
}