"use client";

import { useEffect, useState } from "react";

type EventState = {
  isLive: boolean;
  isPaused: boolean;
  ended: boolean;
  announcement: string | null;
};

export default function EventControl() {
  const [state, setState] = useState<EventState | null>(null);
  const [announcement, setAnnouncement] = useState("");

  async function loadState() {
    const response = await fetch("/api/admin/event", {
      cache: "no-store",
    });

    if (!response.ok) return;

    const data = await response.json();

    setState(data);
    setAnnouncement(data.announcement ?? "");
  }

  async function update(data: Partial<EventState>) {
    await fetch("/api/admin/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    loadState();
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadState();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!state) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        Event Control
      </h2>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={() =>
            update({
              isLive: true,
              isPaused: false,
              ended: false,
            })
          }
          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          ▶ Start
        </button>

        <button
          onClick={() =>
            update({
              isPaused: true,
            })
          }
          className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
        >
          ⏸ Pause
        </button>

        <button
          onClick={() =>
            update({
              isPaused: false,
            })
          }
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          ▶ Resume
        </button>

        <button
          onClick={() =>
            update({
              ended: true,
            })
          }
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          ■ End Event
        </button>

      </div>

      <div className="mt-8">

        <label className="mb-2 block font-semibold">
          Announcement
        </label>

        <textarea
          value={announcement}
          onChange={(e) =>
            setAnnouncement(e.target.value)
          }
          className="w-full rounded-lg border p-3"
          rows={4}
        />

        <button
          onClick={() =>
            update({
              announcement,
            })
          }
          className="mt-4 rounded-lg bg-slate-900 px-5 py-2 text-white"
        >
          Update Announcement
        </button>

      </div>

    </div>
  );
}
