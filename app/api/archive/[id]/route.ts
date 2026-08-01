import { prisma } from "@/lib/prisma";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import {
  COOKIE_NAME,
  isValidAdminToken,
} from "@/lib/admin-auth";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(
  request: Request,
  { params }: Context
) {
    const cookieStore = await cookies();

    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!isValidAdminToken(token)) {
    return Response.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

  try {
    const { id } = await params;
    const archiveId = Number(id);

    if (Number.isNaN(archiveId)) {
      return Response.json(
        { error: "Invalid archive ID." },
        { status: 400 }
      );
    }

    const body = await request.json();

    const {
      name,
      description,
      category,
      keywords,
    } = body;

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

    const archive = await prisma.archiveItem.update({
      where: {
        id: archiveId,
      },
      data: {
        name,
        description,
        category,
        keywords,
      },
    });

    return Response.json({
      success: true,
      archive,
    });
  } catch (error) {
    console.error("Archive update failed:", error);

    return Response.json(
      { error: "Failed to update archive." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: Context
) {
    const cookieStore = await cookies();

    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!isValidAdminToken(token)) {
    return Response.json(
        { error: "Unauthorized." },
        { status: 401 }
        );
    }
    
  try {
    const { id } = await params;
    const archiveId = Number(id);

    if (Number.isNaN(archiveId)) {
      return Response.json(
        { error: "Invalid archive ID." },
        { status: 400 }
      );
    }

    const archive = await prisma.archiveItem.findUnique({
      where: {
        id: archiveId,
      },
    });

    if (!archive) {
      return Response.json(
        { error: "Archive not found." },
        { status: 404 }
      );
    }

    const filePath = path.join(
      process.cwd(),
      "public",
      "archive",
      archive.filename
    );

    await fs.rm(filePath, { force: true });

    await prisma.archiveItem.delete({
      where: {
        id: archiveId,
      },
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error("Archive deletion failed:", error);

    return Response.json(
      { error: "Failed to delete archive." },
      { status: 500 }
    );
  }
}