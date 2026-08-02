import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";
import { ADMIN_CONFIG } from "@/lib/config";

export async function getCurrentAdmin() {

  const cookieStore =
    await cookies();

  const token =
    cookieStore.get(
      ADMIN_CONFIG.ADMIN_SESSION_COOKIE
    )?.value;

  if (!token) {
    return null;
  }

  const session =
    await prisma.adminSession.findUnique({
      where: {
        token,
      },
    });

  if (!session) {
    return null;
  }

  if (session.expiresAt < new Date()) {

    await prisma.adminSession.delete({
      where: {
        id: session.id,
      },
    });

    return null;

  }

  await prisma.adminSession.update({
    where: {
      id: session.id,
    },
    data: {
      lastSeen: new Date(),
    },
  });

  return session;

}