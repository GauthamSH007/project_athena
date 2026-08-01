"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const recoveredDocuments = [
  "OBITUARY",
  "DIARY",
  "TERMINAL LOGS",
  "CIRCUIT DIAGRAMS",
  "SPECTRAL PHOTOGRAPH",
];

const finalLines = [
  "The truth was never hidden inside the computer;",
  "it has always been waiting where my story began.",
];

export default function Finale() {
  const [documentIndex, setDocumentIndex] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [shutdown, setShutdown] = useState(false);

  useEffect(() => {
    const documentTimer = setInterval(() => {
      setDocumentIndex((prev) => {
        if (prev >= recoveredDocuments.length - 1) {
          clearInterval(documentTimer);

          setTimeout(() => {
            setShowFinal(true);
          }, 2500);

          return prev;
        }

        return prev + 1;
      });
    }, 900);

    return () => clearInterval(documentTimer);
  }, []);

  useEffect(() => {
    if (!showFinal) return;

    const shutdownTimer = setTimeout(() => {
      setShutdown(true);
    }, 12000);

    return () => clearTimeout(shutdownTimer);
  }, [showFinal]);

  return (
    <section className="relative min-h-[850px] overflow-hidden rounded-2xl bg-slate-50 text-blue-950">

      {/* GLOBAL GLITCH / FLASH */}
      <div className="pointer-events-none absolute inset-0 z-30 animate-[screenFlash_7s_infinite]" />

      {/* SCANLINES */}
      <div className="pointer-events-none absolute inset-0 z-20 opacity-10 [background:repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,white_4px)]" />

      {/* INITIAL TITLE */}
      {!showFinal && !shutdown && (
        <div className="absolute inset-0 z-10 flex items-center justify-center px-8 text-center">
          <div className="max-w-4xl">
            <p className="animate-pulse text-sm tracking-[0.5em] text-blue-950">
              MEMORY FRAGMENT 08
            </p>

            <h1 className="mt-6 text-4xl font-black uppercase tracking-[0.12em] md:text-6xl">
              Well Done Mortals,
            </h1>

            <h2 className="mt-3 text-2xl font-bold uppercase tracking-[0.2em] text-blue-950 md:text-4xl">
              Tracking So Far
            </h2>
          </div>
        </div>
      )}

      {/* FLOOR PLAN */}
      {showFinal && !shutdown && (
        <div className="relative z-10 min-h-[850px] p-6 md:p-10">

          <div className="mx-auto max-w-6xl">

            <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs tracking-[0.5em] text-blue-950">
                  THE_RESTING_PLACE
                </p>

                <h1 className="mt-2 text-2xl font-bold tracking-wider">
                  ARCHIVE LOCATION RECOVERED
                </h1>
              </div>

              <span className="font-mono text-xs text-red-500">
                SIGNAL UNSTABLE
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

              {/* FLOOR PLAN */}
              <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-white p-4">

                <Image
                  src="/images/finale.png"
                  alt="Recovered library floor plan"
                  width={1400}
                  height={1000}
                  className="h-auto w-full"
                  priority
                />

                {/* RED SEARCH PATH */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M8 88 L20 78 L17 64 L33 60 L30 45 L48 42 L62 28 L76 31 L71 18 L88 13"
                    fill="none"
                    stroke="red"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-[drawPath_4s_ease-out_forwards]"
                  />

                  <circle
                    cx="88"
                    cy="13"
                    r="4"
                    fill="none"
                    stroke="red"
                    strokeWidth="1"
                    className="animate-pulse"
                  />

                  <circle
                    cx="88"
                    cy="13"
                    r="6"
                    fill="none"
                    stroke="red"
                    strokeWidth="0.5"
                    opacity="0.6"
                  />
                </svg>

                {/* HANDWRITTEN NOTE */}
                <div className="absolute right-4 top-4 max-w-[220px] rotate-[-5deg] font-mono text-sm text-red-700 md:right-8 md:top-8 md:text-base">
                  Who decides what history remembers?
                </div>
              </div>

              {/* SIDE STORY */}
              <div className="space-y-6">

                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-6">

                  <p className="font-mono text-xs tracking-[0.3em] text-blue-950">
                    RECOVERED DOCUMENT
                  </p>

                  <h2 className="mt-4 text-2xl font-black text-blue-950">
                    {recoveredDocuments[documentIndex]}
                  </h2>

                  <div className="mt-6 h-1 overflow-hidden bg-slate-800">
                    <div className="h-full w-full animate-[documentFlash_0.9s_linear]" />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-6">
                  <p className="leading-8 text-blue-950">
                    You have seen my memories...
                  </p>

                  <p className="mt-4 leading-8 text-blue-950">
                    but memories are fragile.
                  </p>

                  <p className="mt-5 border-l-2 border-slate-600 pl-4 font-mono text-sm italic text-blue-950">
                    Static crackles from somewhere inside the archive.
                  </p>
                </div>

              </div>
            </div>

            {/* FINAL LINES */}
            <div className="mx-auto mt-14 max-w-4xl text-center">

              <p className="font-mono text-lg font-bold leading-9 tracking-[0.12em] text-blue-950 md:text-2xl">
                {finalLines[0]}
              </p>

              <p className="mt-4 font-mono text-lg font-bold leading-9 tracking-[0.12em] text-blue-950 md:text-2xl">
                {finalLines[1]}
              </p>

            </div>

            {/* YOUR FINAL PHYSICAL CLUE GOES HERE */}
            <div className="mx-auto mt-14 max-w-3xl border border-red-900/60 bg-red-950/10 p-6 text-center">

              <p className="text-xs tracking-[0.4em] text-red-500">
                FINAL LOCATION
              </p>

              <p className="mt-5 font-mono text-lg leading-8 text-blue-950 md:text-xl">
                YOUR FINAL POETIC LIBRARY DIRECTION GOES HERE.
              </p>

            </div>

            <div className="mt-12 text-center">

              <p className="font-mono text-sm tracking-[0.3em] text-blue-950">
                THE ARCHIVE IS COMPLETE.
              </p>

              <p className="mt-4 font-mono text-lg font-bold text-blue-950">
                NOW... FINISH THE STORY.
              </p>

            </div>

          </div>
        </div>
      )}

      {/* SHUTDOWN */}
      {shutdown && (
        <div className="relative z-10 flex min-h-[850px] items-center justify-center bg-black px-8 text-center">

          <div className="font-mono">

            <p className="text-xs tracking-[0.5em] text-blue-950">
              ATHENA TERMINAL
            </p>

            <p className="mt-8 text-xl font-bold tracking-[0.2em] text-blue-950">
              ARCHIVE COMPLETE
            </p>

            <p className="mt-4 text-sm text-blue-950">
              SYSTEM POWER STABILIZED
            </p>

            <p className="mt-8 animate-pulse text-red-600">
              _
            </p>

          </div>
        </div>
      )}

      <section className="mt-16 rounded-2xl border border-slate-200 bg-slate-900 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-blue-950">
          ATHENA TERMINAL
        </p>

        <h2 className="mt-5 text-4xl font-black text-blue-950">
          THE ARCHIVE IS COMPLETE
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-950">
          Your journey inside the digital archive ends here.
          Follow the final clue and uncover the truth hidden
          beyond the terminal.
        </p>
      </section>

    </section>
  );
}