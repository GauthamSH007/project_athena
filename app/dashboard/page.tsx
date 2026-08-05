"use client";

import Link from "next/link";
import { useGame } from "@/lib/gamecontext";
import ParticipantShell from "@/components/participantShell";
import ProgressBar from "@/components/dashboard/progressBar";

export default function Dashboard() {
  const {
    currentPuzzle,
    highestUnlocked,
  } = useGame();

  return (
    <ParticipantShell>

      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">

        {/* CAMPAIGN LABEL */}
        <p className="text-xs font-semibold lowercase tracking-[0.3em] text-slate-400">
          projectAthena-campaign2026
        </p>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          {/* TITLE */}
          <div className="min-w-0">

            <p className="text-sm font-semibold tracking-[0.3em] text-slate-500">
              RSET NDLI PRESENTS
            </p>

            <h1 className="mt-3 whitespace-nowrap text-5xl font-black tracking-tight text-slate-900 md:text-6xl">
              THE GHOST PROTOCOL
            </h1>

          </div>

          {/* PROGRESS */}
          {/*<div className="w-full max-w-md lg:ml-auto lg:min-w-[320px] lg:flex-shrink-0">*/}
            <ProgressBar />
          {/*</div>*/}
        </div>
        {/* WELCOME */}
        <section className="mt-10 max-w-4xl">

          <h2 className="text-3xl font-bold text-slate-800">
            Welcome Mortals,
          </h2>

          <p className="mt-5 text-lg leading-9 text-slate-600">
            The archive has awakened.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Somewhere inside the forgotten records lies the
            fractured story of a memory that refused to disappear.
            Documents, transmissions, research papers, photographs
            and corrupted systems have survived — but the truth is
            scattered between them.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Your task is to reconstruct the story one memory at a
            time. Solve the current puzzle to unlock the next
            fragment. Previously restored memories remain available
            through the sidebar.
          </p>

        </section>

        {/* RULES */}
        <section className="mt-12 rounded-2xl border border-slate-300 bg-white p-7">

          <h2 className="text-2xl font-bold text-slate-800">
            Rules &amp; Instructions to Participants
          </h2>

          <div className="mt-6 min-h-[180px] rounded-xl border border-dashed border-slate-300 p-6 text-slate-400">
            <p>
              1. System & Hardware Usage
            </p>
            <p className="mt-3 text-sm">
              One Machine Per Team : No Internet Access : Provided Reference Materials #Archives.
            </p>
            <br></br>
            <p>
              2. Mobile Phones & Electronic Devices
            </p>
            <p className="mt-3 text-sm">
              All mobile phones, and E-devices must be turned off and placed in your bags/pockets before the event.<br></br>
              Violation of this will result in disqualification.
            </p>
            <br></br>
            <p>
              3. Fair Play & Anti-Cheating
            </p>
            <p className="mt-3 text-sm">
              Teams must work strictly on their own. Looking at another team's
              screen, sharing answers, or taking hints from neighboring workstations is strictly forbidden.<br></br>
              Prizes (1st, 2nd, and 3rd place) will be awarded strictly based on the order of completion
              time.<br></br>
              You have the full 4-hour lab window to complete the experience. Take your
              time, enjoy the story, and solve the puzzles systematically.
            </p>
            <br></br>
            <p>
              4. Lab Etiquette & Invigilators
            </p>
            <p className="mt-3 text-sm">
              Need Assistance? If you experience a hardware malfunction or system freeze, raise your
              hand to alert a volunteer or invigilator immediately.<br></br>
              Volunteers cannot give puzzle hints. They are present only to ensure technical stability and
              enforce event rules.<br></br>
              Respect the Equipment: Treat all lab hardware, desks, and event props with care.
              <br></br><br></br></p>
            <center><p><b>"Your intellect is your only weapon. Good luck, Operatives."</b><br></br>
              — RSET NDLI
              </p></center>
          </div>

        </section>

        {/* CURRENT MEMORY */}
        <section className="mt-10 rounded-2xl border border-slate-300 bg-white p-7">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Current Memory
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                Memory {currentPuzzle}
              </h2>

              <p className="mt-3 text-slate-600">
                {highestUnlocked === 1
                  ? "Your first memory is waiting to be restored."
                  : `You have unlocked ${highestUnlocked} memories.`}
              </p>

            </div>

            <Link
              href="/game"
              className="rounded-xl bg-slate-900 px-8 py-4 text-lg font-bold text-white transition-all 
              duration-200 hover:bg-slate-800 hover:scale-[1.03] active:scale-[0.98]"
            >
              Continue Investigation
            </Link>

          </div>

        </section>

        {/* CREDITS */}
        <section className="mt-12 rounded-2xl border border-slate-300 bg-white p-7">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Credits
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-800">
            People Behind Ghost Protocol
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-700">
                Lead Dev
              </p>

              <p className="mt-1 text-slate-600">
                Gautham Subramanian H
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-700">
                Event / Campaign
              </p>

              <p className="mt-1 text-slate-600">
                Project Athena · Ghost Protocol
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-700">
                Presented For
              </p>

              <p className="mt-1 text-slate-600">
                RSET NDLI · Techshethra 2026
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-700">
                Contributors
              </p>

              <p className="mt-1 text-slate-600">
               LoginInterface - MariaJoe Joshy, S3 ECB<br></br>
                PuzzleDesign - Cyril Bijoy and Team<br></br>
                Storyline - Cyril Bijoy, S5 ECA<br></br>
                Graphics - Gautham S H and Team<br></br>
                Testing - Dhrishya Pradeep, S7 ECA<br></br>
              </p>
            </div>

          </div>

        </section>

      </div>

    </ParticipantShell>
  );
}