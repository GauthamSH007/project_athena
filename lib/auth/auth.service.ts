import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { CONFIG } from "../config";
import type {
  LoginResult,
} from "../types/auth";

import { prisma } from "../prisma";
import { normalizeUsername } from "../utils/normalize";

export class AuthService {

  static async login(
    username: string,
    password: string
  ): Promise<LoginResult> {
    const normalizedUsername =
        normalizeUsername(username);

    const team = await prisma.team.findUnique({
        where: {
        username: normalizedUsername,
        },
    });

    if (!team) {
        return {
        success: false,
        message: "Invalid username or password.",
        };
    }

    const passwordMatches =
        await bcrypt.compare(
        password,
        team.password
        );

    const fallbackMatches =
        password === CONFIG.DEFAULT_TEAM_PASSWORD;

    if (!passwordMatches && !fallbackMatches) {
        return {
        success: false,
        message: "Invalid username or password.",
        };
    }

    const token =
        AuthService.generateToken();

    const expiresAt = new Date();

    expiresAt.setHours(
        expiresAt.getHours() +
        CONFIG.SESSION_DURATION_HOURS
    );

    await prisma.session.deleteMany({
        where: {
            teamId: team.id,
        },
    });

    await prisma.teamProgress.upsert({
        where: {
            teamId: team.id,
        },
        update: {},
        create: {
            teamId: team.id,
        },
    });

    await prisma.session.create({
        data: {
            token,
            teamId: team.id,
            expiresAt,
            lastSeen: new Date(),
        },
    });

    return {
        success: true,

        token,

        team: {
        id: team.id,
        displayName: team.displayName,
        username: team.username,
        },
    };
  }

  static async logout(
    token: string
  ) {
    await prisma.session.deleteMany({
        where: {
        token,
        },
    });
  }

  static async verifySession(
    token: string
  ) {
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

    return session;

  }

  static async touchSession(
    token: string
  ) {
    await prisma.session.updateMany({
        where: {
            token,
        },
        data: {
            lastSeen: new Date(),
        },
    });
  }

  static generateToken() {
    return randomBytes(32).toString("hex");
  }

}