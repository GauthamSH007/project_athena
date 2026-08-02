"use client";

import { useEffect, useState } from "react";

type Team = {
  id: number;
  displayName: string;
  username: string;
  progress: {
    highestUnlocked: number;
    currentPuzzle: number;
    finished: boolean;
  } | null;
};

export default function TeamManager() {

  const [teams, setTeams] = useState<Team[]>([]);

  async function loadTeams() {
    const response = await fetch("/api/admin/teams", {
      cache: "no-store",
    });

    if (!response.ok) return;

    setTeams(await response.json());
  }
  
  async function resetTeam(teamId: number) {

    const ok = confirm(
      "Reset this team's progress?"
    );

    if (!ok) return;

    await fetch("/api/admin/reset", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        teamId,
      }),

    });

    await loadTeams();
    alert("Team reset successfully.");
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadTeams();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        Team Manager
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="py-3 text-left">Team</th>

            <th>Memory</th>

            <th>Status</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {teams.map(team => (

            <tr
              key={team.id}
              className="border-b last:border-0"
            >

              <td className="py-3">

                <div className="font-semibold">
                  {team.displayName}
                </div>

                <div className="text-sm text-slate-500">
                  {team.username}
                </div>

              </td>

              <td className="text-center">

                {team.progress?.highestUnlocked ?? 1}

              </td>

              <td className="text-center">

                {team.progress?.finished
                  ? "Finished"
                  : "Playing"}

              </td>

              <td className="text-center">

                <button
                  onClick={() => resetTeam(team.id)}
                  className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                >
                  Reset
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
