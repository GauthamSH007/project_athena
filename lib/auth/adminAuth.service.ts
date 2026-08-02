import { randomBytes } from "crypto";

import { prisma } from "@/lib/prisma";
import { ADMIN_CONFIG } from "@/lib/config";

export class AdminAuthService {

  static generateToken() {
    return randomBytes(32).toString("hex");
  }

  static async login(password: string): Promise<
      | {
      success: true;
      token: string;
    }
  | {
      success: false;
      message: string;
    }
> {

    if (password !== ADMIN_CONFIG.ADMIN_PASSWORD) {
      return {
        success: false,
        message: "❗invalid entry, try again",
      };
    }

    const token = this.generateToken();

    const expiresAt = new Date();

    expiresAt.setHours(
      expiresAt.getHours() +
      ADMIN_CONFIG.ADMIN_SESSION_DURATION_HOURS
    );

    // Only one active admin session
    await prisma.adminSession.deleteMany();

    await prisma.adminSession.create({
      data: {
        token,
        expiresAt,
      },
    });

    return {
      success: true,
      token,
    };
  }

  static async logout(token: string) {
    await prisma.adminSession.deleteMany({
      where: {
        token,
      },
    });
  }

  static async verifySession(token: string) {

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

    return session;
  }

  static async touchSession(token: string) {

    await prisma.adminSession.updateMany({
      where: {
        token,
      },
      data: {
        lastSeen: new Date(),
      },
    });

  }

}