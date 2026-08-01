import { cookies } from "next/headers";

import { AuthService } from "@/lib/auth/auth.service";
import { CONFIG } from "@/lib/config";

export async function POST(request: Request) {
  const body = await request.json();

  const result = await AuthService.login(
    body.username,
    body.password
  );

  if (!result.success) {
    return Response.json(result, {
      status: 401,
    });
  }

  const cookieStore = await cookies();

  cookieStore.set({
    name: CONFIG.SESSION_COOKIE,
    value: result.token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge:
      CONFIG.SESSION_DURATION_HOURS *
      60 *
      60,
  });

  return Response.json({
    success: true,
    team: result.team,
  });
}