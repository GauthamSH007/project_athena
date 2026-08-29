"use client";

import PuzzleSidebar from "@/components/puzzlesidebar";
import Navbar from "@/components/navbar";
import AuthGuard from "@/components/authGuard";
import EventGuard from "./eventGuard";

type Props = {
  children: React.ReactNode;
};

export default function ParticipantShell({
  children,
}: Props) {
  return (
    <AuthGuard>
      <EventGuard>
      <div className="participant-space min-h-screen bg-transparent text-slate-100">

        <div className="flex min-h-screen">

            {/* SIDEBAR */}
            <aside className="hidden w-64 shrink-0 border-r border-white/15 bg-slate-950/65 backdrop-blur-sm md:block">
            <PuzzleSidebar />
            </aside>

            {/* MAIN AREA */}
            <div className="flex min-w-0 flex-1 flex-col">

            <Navbar immersive />

            <main className="flex-1">
                {children}
            </main>
            </div>
        </div>
     </div>
    </EventGuard>
    </AuthGuard>
  );
}
