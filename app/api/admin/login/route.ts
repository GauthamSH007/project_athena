import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { AdminAuthService } from "@/lib/auth/adminAuth.service";
import { ADMIN_CONFIG } from "@/lib/config";

export async function POST(request: Request) {

  const body = await request.json();

  const result =
    await AdminAuthService.login(
      body.password
    );

  if (!result.success) {

    return NextResponse.json(
      result,
      {
        status: 401,
      }
    );

  }

  const cookieStore =
    await cookies();

  cookieStore.set({

    name:
      ADMIN_CONFIG.ADMIN_SESSION_COOKIE,

    value:
      result.token,

    httpOnly: true,

    sameSite: "lax",

    secure:
       process.env.NODE_ENV === "production",

    path: "/",

    maxAge:
      ADMIN_CONFIG.ADMIN_SESSION_DURATION_HOURS *
      60 *
      60,

  });

  return NextResponse.json({
    success: true,
  });

}