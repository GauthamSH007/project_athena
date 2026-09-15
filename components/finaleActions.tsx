"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useGame } from "@/lib/gamecontext";

export default function FinaleActions() {
  const [isRestarting, setIsRestarting] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const router = useRouter();
  const { refreshProgress } = useGame();

  async function restart() {
    setIsRestarting(true);

    try {
      const response = await fetch("/api/progress/restart", { method: "POST" });
      if (!response.ok) throw new Error("Unable to reset progress");

      await refreshProgress();
      window.location.assign("/dashboard");
    } catch {
      setIsRestarting(false);
    }
  }

  async function endSession() {
    setIsEnding(true);

    try {
      const resetResponse = await fetch("/api/progress/restart", { method: "POST" });
      if (!resetResponse.ok && resetResponse.status !== 401) {
        throw new Error("Unable to reset progress");
      }

      const logoutResponse = await fetch("/api/auth/logout", { method: "POST" });
      if (!logoutResponse.ok && logoutResponse.status !== 401) {
        throw new Error("Unable to end session");
      }

      await refreshProgress();
      window.location.replace("/login");
    } catch {
      setIsEnding(false);
      window.location.replace("/login");
    }
  }

  return (
    <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
      <button
        className="rounded-xl border border-slate-400/40 px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.25em] text-slate-200 transition hover:border-white hover:bg-white/10 disabled:cursor-wait disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        disabled={isEnding || isRestarting}
        onClick={endSession}
        type="button"
      >
        {isEnding ? "Ending..." : "End"}
      </button>
      <button
        className="rounded-xl bg-cyan-300 px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-cyan-200 disabled:cursor-wait disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-slate-950"
        disabled={isRestarting || isEnding}
        onClick={restart}
        type="button"
      >
        {isRestarting ? "Restoring..." : "Restore Again"}
      </button>
    </div>
  );
}
