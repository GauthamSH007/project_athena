"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type EventState = {
  isLive: boolean;
  isPaused: boolean;
  ended: boolean;
  announcement: string | null;
};

export default function EventGuard({
  children,
}: {
  children: React.ReactNode;
}) {

  const [loading, setLoading] =
    useState(true);

  const [state, setState] =
    useState<EventState | null>(null);

  useEffect(() => {

    let source: EventSource | null = null;

    async function load() {

      try {

        const response =
          await fetch("/api/event", {
            cache: "no-store",
          });

        if (!response.ok) {
          console.error(
            "Unable to fetch event state."
          );
          return;
        }

        const data =
          await response.json();

        setState(data);

      } catch (error) {

        console.error(
          "Failed to load event state.",
          error
        );

      } finally {

        setLoading(false);

      }

    }

    load();

    source = new EventSource(
      "/api/event/stream"
    );

    source.onmessage = (event) => {

      try {

        const data =
          JSON.parse(event.data);

        console.log(
          "[SSE] Event Update:",
          data
        );

        setState(data);

      } catch (error) {

        console.error(
          "Invalid SSE payload.",
          error
        );

      }

    };

    source.onerror = () => {

      console.warn(
        "SSE disconnected."
      );

      source?.close();

    };

    return () => {

      source?.close();

    };

  }, []);

  if (loading) {
    return null;
  }

  if (!state) {
    return null;
  }

  if (!state.isLive) {

    return (
      <EventScreen
        title="Ghost Protocol"
        subtitle="The investigation has not yet begun."
        announcement={state.announcement}
      />
    );

  }

  if (state.isPaused) {

    return (
      <EventScreen
        title="Investigation Suspended"
        subtitle="Please wait while the archive stabilizes."
        announcement={state.announcement}
      />
    );

  }

  if (state.ended) {

    return (
      <EventScreen
        title="Transmission Complete"
        subtitle="Ghost Protocol has concluded."
        announcement={state.announcement}
      />
    );

  }

  return <>{children}</>;

}

function EventScreen({
  title,
  subtitle,
  announcement,
}: {
  title: string;
  subtitle: string;
  announcement: string | null;
}) {

  return (

    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >

        <div className="max-w-2xl text-center">

          <h1 className="text-5xl font-black">
            {title}
          </h1>

          <p className="mt-6 text-xl text-slate-300">
            {subtitle}
          </p>

          {announcement && (

            <div
              className="
                mt-10
                rounded-xl
                border
                border-slate-700
                bg-slate-900
                p-6
                max-w-2xl
                mx-auto
              "
            >

              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.35em]
                  text-emerald-400
                "
              >
                ARCHIVE TRANSMISSION
              </p>

              <p
                className="
                  mt-4
                  text-lg
                  leading-8
                  whitespace-pre-wrap
                  break-words
                  overflow-hidden
                "
              >
                {announcement}
              </p>

            </div>

          )}

        </div>

      </motion.main>

    </main>

  );

}