import { subscribe } from "@/lib/eventBus";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const encoder = new TextEncoder();
  let unsubscribe: (() => void) | undefined;

  const stream = new ReadableStream({
    start(controller) {
      const send = (message: string) => {
        controller.enqueue(encoder.encode(message));
      };

      send(": connected\n\n");
      unsubscribe = subscribe(send);
    },
    cancel() {
      unsubscribe?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection:
        "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
