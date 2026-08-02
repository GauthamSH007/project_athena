import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { getLeaderboard } from "@/lib/leaderboard";

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  return Response.json(await getLeaderboard());
}
