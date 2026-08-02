"use client";

import { useEffect, useState } from "react";

type Team = {
  id: number;
  displayName: string;
  username: string;
  highestUnlocked: number;
  currentPuzzle: number;
  finished: boolean;
  finishTime: string | null;
  lastSeen: string | null;
};

export default function Leaderboard() {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    const source = new EventSource("/api/admin/leaderboard/stream");

    source.onmessage = (event) => {
      setTeams(JSON.parse(event.data) as Team[]);
    };

    return () => source.close();
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        Live Leaderboard
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="py-3 text-left">Rank</th>

            <th className="text-left">
              Team
            </th>

            <th>
              Memory
            </th>

            <th>
              Status
            </th>

            <th>
              Last Seen
            </th>

          </tr>

        </thead>

        <tbody>

          {teams.map((team, index) => (

            <tr
              key={team.id}
              className="border-b last:border-0"
            >

              <td className="py-4">

                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : index + 1}

              </td>

              <td>

                {team.displayName}

              </td>

              <td className="text-center">

                {team.highestUnlocked}

              </td>

              <td className="text-center">

                {team.finished
                  ? "DONE"
                  : "LIVE"}

              </td>

              <td className="text-center">

                {team.lastSeen
                  ? new Date(
                      team.lastSeen
                    ).toLocaleTimeString()
                  : "--"}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
