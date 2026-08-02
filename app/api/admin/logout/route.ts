import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { AdminAuthService } from "@/lib/auth/adminAuth.service";
import { ADMIN_CONFIG } from "@/lib/config";

export async function POST(request: Request) {

  const cookieStore =
    await cookies();

  const token =
    cookieStore.get(
      ADMIN_CONFIG.ADMIN_SESSION_COOKIE
    )?.value;

  if (token) {
    await AdminAuthService.logout(token);
  }

  cookieStore.delete(
    ADMIN_CONFIG.ADMIN_SESSION_COOKIE
  );

  return NextResponse.redirect(
    new URL("/admin/login", request.url)
  );

}