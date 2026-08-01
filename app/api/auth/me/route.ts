import { cookies } from "next/headers";

import { AuthService } from "@/lib/auth/auth.service";
import { CONFIG } from "@/lib/config";

export async function GET() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get(CONFIG.SESSION_COOKIE)
      ?.value;

  if (!token) {
    return Response.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  const session =
    await AuthService.verifySession(token);

  if (!session) {
    return Response.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  await AuthService.touchSession(token);

  return Response.json({
    authenticated: true,
    team: {
      id: session.team.id,
      displayName:
        session.team.displayName,
      username:
        session.team.username,
    },
  });
}