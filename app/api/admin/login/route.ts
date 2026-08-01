import { NextResponse } from "next/server";
import {
  COOKIE_NAME,
  createAdminToken,
} from "@/lib/admin-auth";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "gauthamsh";

export async function POST(request: Request) {
  const body = await request.json();

  const { username, password } = body;

  if (
    username !== ADMIN_USERNAME ||
    password !== ADMIN_PASSWORD
  ) {
    return NextResponse.json(
      { error: "Invalid credentials." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    success: true,
  });

  response.cookies.set({
    name: COOKIE_NAME,
    value: createAdminToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return response;
}