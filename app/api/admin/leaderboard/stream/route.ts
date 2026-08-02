import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import {
  getLeaderboard,
  subscribeToLeaderboard,
} from "@/lib/leaderboard";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const encoder = new TextEncoder();
  let unsubscribe: (() => void) | undefined;

  const stream = new ReadableStream({
    async start(controller) {
      const send = (message: string) => {
        controller.enqueue(encoder.encode(message));
      };

      unsubscribe = subscribeToLeaderboard(send);
      send(`data: ${JSON.stringify(await getLeaderboard())}\n\n`);
    },
    cancel() {
      unsubscribe?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
