"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SystemStatusSnapshot = {
  status: {
    totalTeams: number;
    finishedTeams: number;
    totalUnlocked: number;
    totalPuzzles: number;
    progressPercentage: number;
    event: { label: "ACTIVE" | "WAITING" | "ENDED"; startedAt: string | null; elapsedSeconds: number };
  };
  teams: Array<{ id: number; name: string; currentPuzzle: number; finished: boolean }>;
  puzzleDistribution: Array<{ puzzle: number; teamCount: number }>;
  leaderboard: Array<{ id: number; name: string; finished: boolean }>;
  recentActivity: Array<{ id: number; teamName: string; description: string; occurredAt: string }>;
};

function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(" : ");
}

export default function SystemStatus(){

    const [snapshot, setSnapshot] = useState<SystemStatusSnapshot>();
    const [now, setNow] = useState(() => Date.now());
    const [receivedAt, setReceivedAt] = useState(() => Date.now());

    useEffect(()=>{
        const source = new EventSource("/api/admin/system/stream");

        source.onmessage = (event) => {
            const snapshot: SystemStatusSnapshot = JSON.parse(event.data);

            setSnapshot(snapshot);
            const received = Date.now();
            setNow(received);
            setReceivedAt(received);
        };

        return () => source.close();

    },[]);

    useEffect(() => {
        const timer = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(timer);
    }, []);

    if(!snapshot){

        return <p>Loading...</p>;

    }

    const { status, teams, puzzleDistribution, leaderboard, recentActivity } = snapshot;
    const isActive = status.event.label === "ACTIVE";
    const elapsedSeconds = status.event.elapsedSeconds + (isActive ? Math.max(0, Math.floor((now - receivedAt) / 1000)) : 0);
    const statusColor = status.event.label === "ACTIVE" ? "bg-emerald-500" : status.event.label === "ENDED" ? "bg-red-500" : "bg-amber-400";

    return(

        <section className="col-span-full space-y-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">

            <div className="flex flex-wrap items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5">

                <h2 className="text-2xl font-bold">
                    ARCHIVE CORE MONITOR
                </h2>

                <div className="mt-4 flex items-center gap-3">

                    <div className={`h-3 w-3 rounded-full ${statusColor}`}/>

                    <span className="font-semibold">ARCHIVE STATUS: {status.event.label}</span>

                </div>

                <div className="text-right text-sm text-slate-600">
                    <p>Start time: {status.event.startedAt ? new Date(status.event.startedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Not started"}</p>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">{formatDuration(elapsedSeconds)}</p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-xl border border-slate-200 bg-white p-5">

                <h3 className="font-bold">

                    Overall Progress <span className="float-right text-slate-500">{status.progressPercentage}%</span>

                </h3>

                <div className="mt-5 h-4 rounded-full bg-slate-200">

                    <div className="h-full rounded-full bg-emerald-500" style={{ width:`${status.progressPercentage}%` }}/>

                </div>

                <p className="mt-3 text-sm text-slate-600">{status.totalUnlocked} unlocked puzzles across {status.totalTeams} teams</p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-bold">Puzzle Distribution</h3>
                <div className="mt-5 space-y-3">
                  {puzzleDistribution.map(({ puzzle, teamCount }) => (
                    <div key={puzzle} className="grid grid-cols-[4.5rem_1fr_4rem] items-center gap-3 text-sm">
                      <span>Puzzle {puzzle}</span>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{ width: `${status.totalTeams ? (teamCount / status.totalTeams) * 100 : 0}%` }} /></div>
                      <span className="text-right text-slate-600">{teamCount} teams</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <section className="rounded-xl border border-slate-200 bg-white p-5">

                <h3 className="font-bold">

                    Team Status

                </h3>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[440px] text-left text-sm">
                    <thead className="border-b text-slate-500"><tr><th className="pb-3">Team</th><th className="pb-3">Current Puzzle</th><th className="pb-3">Finished</th></tr></thead>
                    <tbody>

                    {teams.map(team=>(
                        <tr key={team.id} className="border-b last:border-0"><td className="py-3 font-medium">{team.name}</td><td className="py-3 text-blue-700">{team.currentPuzzle}</td><td className={`py-3 font-medium ${team.finished ? "text-emerald-700" : "text-slate-500"}`}>{team.finished ? "✓ Complete" : "— Active"}</td></tr>
                    ))}
                    </tbody>
                  </table>
                </div>

            </section>

            <div className="grid gap-6 lg:grid-cols-3">
              <section className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold">Completion Count</h3><p className="mt-4 text-3xl font-bold text-emerald-600">{status.finishedTeams} <span className="text-base font-medium text-slate-500">/ {status.totalTeams}</span></p><p className="mt-1 text-sm text-slate-600">Teams Finished</p></section>
              <section className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><h3 className="font-bold">Leaderboard Preview</h3><Link href="/admin/players" className="text-sm text-blue-600 hover:underline">View all</Link></div><ol className="mt-4 space-y-2 text-sm">{leaderboard.map((team, index) => <li key={team.id} className="flex justify-between"><span>{index + 1}. {team.name}</span><span className={team.finished ? "text-emerald-600" : "text-blue-600"}>{team.finished ? "Finished" : "Active"}</span></li>)}</ol></section>
              <section className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-slate-100"><h3 className="font-bold">Archive Health</h3><dl className="mt-4 space-y-2 text-sm text-slate-300"><div className="flex justify-between"><dt>Integrity</dt><dd className="text-emerald-400">100%</dd></div><div className="flex justify-between"><dt>Memory Fragments</dt><dd>Stable</dd></div><div className="flex justify-between"><dt>Archive Core</dt><dd className="text-emerald-400">Online</dd></div><div className="flex justify-between"><dt>Spirit Activity</dt><dd>Normal</dd></div></dl></section>
            </div>

            <section className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold">Live Log</h3><div className="mt-4 space-y-3">{recentActivity.length ? recentActivity.map((activity) => <div key={activity.id} className="grid grid-cols-[3.5rem_1fr] gap-3 text-sm"><time className="font-mono text-slate-500">{new Date(activity.occurredAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time><p>{activity.description}</p></div>) : <p className="text-sm text-slate-500">No team activity recorded yet.</p>}</div></section>
        </section>

    );

}
