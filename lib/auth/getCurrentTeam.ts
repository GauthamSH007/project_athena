import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";
import { CONFIG } from "@/lib/config";

export async function getCurrentTeam() {
  const cookieStore = await cookies();

  const token = cookieStore.get(CONFIG.SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: {
      token,
    },
    include: {
      team: true,
    },
  });

  if (!session) {
    return null;
  }

  if (session.expiresAt < new Date()) {
    await prisma.session.delete({
      where: {
        id: session.id,
      },
    });

    return null;
  }

  // Keep session alive while user is active
  await prisma.session.update({
    where: {
      id: session.id,
    },
    data: {
      lastSeen: new Date(),
    },
  });

  return session.team;
}