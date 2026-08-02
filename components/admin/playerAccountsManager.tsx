"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type Team = {
  id: number;
  displayName: string;
  username: string;
};

type Props = {
  initialTeams: Team[];
};

export default function PlayerAccountsManager({ initialTeams }: Props) {
  const [teams, setTeams] = useState(initialTeams);
  const [teamName, setTeamName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  async function createTeams(teamNames: string[]) {
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamNames }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error ?? "Unable to create accounts.");
        return;
      }

      const refresh = await fetch("/api/admin/teams", { cache: "no-store" });
      if (refresh.ok) {
        setTeams(await refresh.json() as Team[]);
      }

      const skipped = result.skipped.length
        ? ` ${result.skipped.length} duplicate or invalid name(s) skipped.`
        : "";
      setMessage(`${result.created.length} account(s) created.${skipped}`);
      setTeamName("");
    } catch {
      setMessage("Unable to contact the server.");
    } finally {
      setBusy(false);
    }
  }

  async function addOne(event: React.FormEvent) {
    event.preventDefault();
    await createTeams([teamName]);
  }

  async function uploadFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const names = (await file.text()).split(/\r?\n/);
    await createTeams(names);
    event.target.value = "";
  }

  async function deleteTeam(team: Team) {
    if (!confirm(`Delete ${team.displayName}? Their progress and active sessions will also be removed.`)) {
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/teams/${team.id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error ?? "Unable to delete the account.");
        return;
      }

      setTeams((currentTeams) => currentTeams.filter(({ id }) => id !== team.id));
      setMessage(`${team.displayName} was deleted.`);
    } catch {
      setMessage("Unable to contact the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm tracking-[0.3em] text-slate-400">GHOST PROTOCOL</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-800">Player Accounts</h1>
          <p className="mt-3 text-slate-600">Create or remove team login accounts.</p>
        </div>
        <Link href="/admin" className="rounded-lg border px-4 py-2 text-sm text-slate-700">
          ← Back to Admin
        </Link>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Add one account</h2>
        <form onSubmit={addOne} className="mt-4 flex flex-wrap gap-3">
          <input
            value={teamName}
            onChange={(event) => setTeamName(event.target.value)}
            placeholder="Team name"
            required
            className="min-w-64 flex-1 rounded-lg border px-4 py-2"
          />
          <button disabled={busy} className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white disabled:opacity-50">
            Add account
          </button>
        </form>
        <p className="mt-3 text-sm text-slate-500">
          Usernames are lowercase and contain no spaces (for example, “Team Alpha” becomes “teamalpha”).
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Bulk upload</h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload a plain-text file in the same format as <code>data/teams.txt</code>: one team name per line.
        </p>
        <input
          ref={fileInput}
          type="file"
          accept="text/plain,.txt"
          onChange={uploadFile}
          disabled={busy}
          className="mt-4 block"
        />
      </section>

      {message && <p className="mt-5 rounded-lg bg-slate-100 p-4 text-slate-700">{message}</p>}

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">Existing accounts ({teams.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-slate-500">
                <th className="pb-3">Team</th>
                <th className="pb-3">Username</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {teams.map((team) => (
                <tr key={team.id} className="border-b last:border-0">
                  <td className="py-3 font-medium">{team.displayName}</td>
                  <td className="py-3 text-slate-600">{team.username}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => void deleteTeam(team)}
                      disabled={busy}
                      className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
