"use client";

import { useEffect } from "react";

type Story = {
  title: string;
  content: string;
};

type Props = {
  isOpen: boolean;
  isLoading: boolean;
  story?: Story;
  onContinue: () => void;
};

export default function StoryModal({
  isOpen,
  isLoading,
  story,
  onContinue,
}: Props) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onContinue();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onContinue]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="presentation"
    >
      <section
        aria-labelledby="story-title"
        aria-modal="true"
        className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-cyan-400/50 bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-cyan-950/50 md:p-8"
        role="dialog"
      >
        <p className="text-xs font-semibold tracking-[0.3em] text-cyan-300">
          RECOVERED MEMORY
        </p>

        <h2 id="story-title" className="mt-3 text-2xl font-bold md:text-3xl">
          {story?.title ?? "Loading story..."}
        </h2>

        <div className="mt-6 space-y-5 whitespace-pre-line leading-7 text-slate-200">
          {isLoading ? "Decrypting story..." : story?.content}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            autoFocus
            className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-950"
            onClick={onContinue}
            type="button"
          >
            Continue
          </button>
        </div>
      </section>
    </div>
  );
}
