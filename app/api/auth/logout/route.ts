import { cookies } from "next/headers";

import { AuthService } from "@/lib/auth/auth.service";
import { CONFIG } from "@/lib/config";

export async function POST() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get(CONFIG.SESSION_COOKIE)
      ?.value;

  if (token) {
    await AuthService.logout(token);
  }

  cookieStore.delete(CONFIG.SESSION_COOKIE);

  return Response.json({
    success: true,
  });
}