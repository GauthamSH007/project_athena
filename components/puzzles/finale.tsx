"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/gamecontext";
import AnswerBox from "@/components/answerbox";

type Stage = "intro" | "recovered" | "answer";
type Story = { title: string; content: string };

export default function Finale() {
  const [stage, setStage] = useState<Stage>("intro");
  const [story, setStory] = useState<Story | null>(null);
  const router = useRouter();
  const { highestUnlocked } = useGame();

  useEffect(() => {
    const controller = new AbortController();

    async function loadStory() {
      try {
        const response = await fetch("/api/stories/8", { signal: controller.signal });
        if (response.ok) setStory(await response.json());
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error("Unable to load the final memory.", error);
        }
      }
    }

    loadStory();
    return () => controller.abort();
  }, []);

  function proceed() {
    setStage((current) => (current === "intro" ? "recovered" : "answer"));
  }

  return (
    <section className="relative min-h-[850px] overflow-hidden rounded-2xl bg-slate-50 text-blue-950">
      <div className="pointer-events-none absolute inset-0 z-30 animate-[screenFlash_7s_infinite]" />
      <div className="pointer-events-none absolute inset-0 z-20 opacity-10 [background:repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,white_4px)]" />

      {stage === "intro" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center px-8 text-center">
          <div className="max-w-4xl">
            <p className="animate-pulse text-sm tracking-[0.5em] text-blue-950">MEMORY FRAGMENT 08</p>
            <h1 className="mt-6 text-4xl font-black uppercase tracking-[0.12em] md:text-6xl">{story?.title ?? "The Final Key & The Trap"}</h1>
            <div className="mx-auto mt-8 max-w-3xl border-y border-blue-950/20 py-6 text-left font-mono text-sm leading-7 text-blue-950 md:text-base">
              <p className="whitespace-pre-line">{story?.content ?? "Decrypting the final memory..."}</p>
            </div>
          </div>
        </div>
      )}

      {stage === "recovered" && (
        <div className="relative z-10 min-h-[850px] p-6 pb-36 md:p-10 md:pb-36">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs tracking-[0.5em] text-blue-950">THE_RESTING_PLACE</p>
                <h1 className="mt-2 text-2xl font-bold tracking-wider">ARCHIVE LOCATION RECOVERED</h1>
              </div>
              <span className="font-mono text-xs text-red-500">SIGNAL UNSTABLE</span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
              <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-white p-4">
                <Image src="/images/finale.png" alt="Recovered library floor plan" width={1400} height={1000} className="h-auto w-full" priority />
                <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M8 88 L20 78 L17 64 L33 60 L30 45 L48 42 L62 28 L76 31 L71 18 L88 13" fill="none" stroke="red" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="animate-[drawPath_4s_ease-out_forwards]" />
                  <circle cx="88" cy="13" r="4" fill="none" stroke="red" strokeWidth="1" className="animate-pulse" />
                  <circle cx="88" cy="13" r="6" fill="none" stroke="red" strokeWidth="0.5" opacity="0.6" />
                </svg>
                <div className="absolute right-4 top-4 max-w-[220px] rotate-[-5deg] font-mono text-sm text-red-700 md:right-8 md:top-8 md:text-base">Who decides what history remembers?</div>
              </div>

              <div className="space-y-6">
                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-6">
                  <p className="font-mono text-xs tracking-[0.3em] text-blue-950">RECOVERED DOCUMENT</p>
                  <h2 className="mt-4 text-2xl font-black text-blue-950">SPECTRAL PHOTOGRAPH</h2>
                  <div className="mt-6 h-1 overflow-hidden bg-slate-800"><div className="h-full w-full animate-[documentFlash_0.9s_linear]" /></div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-6">
                  <p className="leading-8 text-blue-950">You have seen my memories...</p>
                  <p className="mt-4 leading-8 text-blue-950">but memories are fragile.</p>
                  <p className="mt-5 border-l-2 border-slate-600 pl-4 font-mono text-sm italic text-blue-950">Static crackles from somewhere inside the archive.</p>
                </div>
              </div>
            </div>

            <div className="mx-auto mt-14 max-w-4xl text-center">
              <p className="font-mono text-lg font-bold leading-9 tracking-[0.12em] text-blue-950 md:text-2xl">The truth was never hidden inside the computer;</p>
              <p className="mt-4 font-mono text-lg font-bold leading-9 tracking-[0.12em] text-blue-950 md:text-2xl">it has always been waiting where my story began.</p>
            </div>
            <div className="mx-auto mt-14 max-w-3xl border border-red-900/60 bg-red-950/10 p-6 text-center">
              <p className="text-xs tracking-[0.4em] text-red-500">FINAL LOCATION</p>
              <p className="mt-5 font-mono text-lg leading-8 text-blue-950 md:text-xl">Contact a volunteer now to receive your IMF password-of-the-day clue.</p>
            </div>
          </div>
        </div>
      )}

      {stage === "answer" && (
        <div className="relative z-10 flex min-h-[850px] items-center justify-center px-6 py-16">
          <div className="w-full max-w-3xl text-center">
            <p className="font-mono text-xs tracking-[0.5em] text-cyan-200">MEMORY FRAGMENT 08</p>
            <h1 className="mt-5 text-4xl font-black uppercase tracking-[0.12em] text-white md:text-6xl">Restore the final memory</h1>
            <p className="mx-auto mt-5 max-w-xl text-slate-200">Enter the key recovered from the archive to stabilize Athena&apos;s final memory.</p>
            <AnswerBox puzzle={8} onRestoreComplete={() => router.push("/the-finale")} />
          </div>
        </div>
      )}

      {stage !== "answer" && (
        <button aria-label="Proceed to the next memory fragment" className="group absolute bottom-8 left-1/2 z-40 -translate-x-1/2 text-center text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950" onClick={proceed} type="button">
          <span className="mx-auto flex h-16 w-16 animate-pulse items-center justify-center rounded-full border border-white/50 bg-white/10 text-4xl font-light leading-none backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/20">→</span>
          <span className="mt-3 block border-t border-white/45 pt-2 text-xs font-semibold uppercase tracking-[0.35em]">Proceed</span>
        </button>
      )}
    </section>
  );
}
