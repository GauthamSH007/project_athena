"use client";

import { useGame } from "@/lib/gamecontext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MiniProgressBar from "@/components/miniProgressBar";

export default function PuzzleSidebar() {
  const {
    currentPuzzle,
    highestUnlocked,
    goToPuzzle,
  } = useGame();
  const router = useRouter();

  async function openPuzzle(puzzle: number) {
    if (puzzle > highestUnlocked) {
      return;
    }

    await goToPuzzle(puzzle);
    router.push("/game");
  }

  return (
    <div className="flex h-screen flex-col">

      {/* LOGO */}
      <div className="flex h-24 items-center justify-center border-b border-slate-200 px-6">
        <Link href="/dashboard">
          <Image
            src="/logos/ndli.png"
            alt="Project Athena"
            width={200}
            height={56}
            className="max-h-14 max-w-full object-contain"
          />
        </Link>
      </div>

      {/* PUZZLE NAVIGATION */}
      <div className="flex-1 overflow-y-auto p-5">

        <p className="px-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Memories
        </p>
        <br></br>
        <MiniProgressBar />

        <div className="mt-4 space-y-2">

          {Array.from({ length: 8 }).map((_, index) => {
            const puzzle = index + 1;

            const unlocked =
              puzzle <= highestUnlocked;

            const current =
              puzzle === currentPuzzle;

            return (
              <button
                key={puzzle}
                disabled={!unlocked}
                onClick={() => openPuzzle(puzzle)}
                className={`w-full rounded-xl px-4 py-3 text-left transition-all ${
                  current
                    ? "bg-slate-900 text-white"
                    : unlocked
                    ? "text-slate-700 hover:bg-slate-100 hover:translate-x-1"
                    : "cursor-not-allowed text-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">

                  <span className="text-lg">
                    {unlocked ? "🟅" : "🔒"}
                  </span>

                  <div>
                    <p className="text-sm font-semibold">
                      Memory0{puzzle}
                    </p>

                    {current && (
                      <p className="mt-0.5 text-xs opacity-70">
                        Current Memory
                      </p>
                    )}
                  </div>

                </div>
              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
}
