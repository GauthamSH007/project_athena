"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/lib/gamecontext";
import PuzzleRenderer from "@/components/puzzlerenderer";
import AnswerBox from "@/components/answerbox";
import StoryModal from "@/components/storyModal";
//import ArchivePanel from "@/components/archivepanel";
//import PuzzleSidebar from "@/components/puzzlesidebar";
import ParticipantShell from "@/components/participantShell";

type Story = {
  title: string;
  content: string;
};

export default function GamePage() {
  const { currentPuzzle } = useGame();
  const [dismissedStoryPuzzle, setDismissedStoryPuzzle] = useState(0);
  const [stories, setStories] = useState<Record<number, Story>>({});
  const storiesRef = useRef<Record<number, Story>>({});
  const [isStoryLoading, setIsStoryLoading] = useState(false);
  const isStoryOpen =
    currentPuzzle <= 7 && dismissedStoryPuzzle !== currentPuzzle;

  useEffect(() => {
    if (!currentPuzzle) return;

    if (currentPuzzle === 8) {
      return;
    }

    if (storiesRef.current[currentPuzzle]) {
      return;
    }

    const controller = new AbortController();

    async function loadStory() {
      setIsStoryLoading(true);

      try {
        const response = await fetch(`/api/stories/${currentPuzzle}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const story: Story = await response.json();
        storiesRef.current[currentPuzzle] = story;
        setStories((currentStories) => ({
          ...currentStories,
          [currentPuzzle]: story,
        }));
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error("Unable to load the story.", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsStoryLoading(false);
        }
      }
    }

    loadStory();

    return () => controller.abort();
  }, [currentPuzzle]);

  return (
    <ParticipantShell>
    <main
        style={{
            display: "flex",
            minHeight: "80vh",
        }}
    >
        {/* <PuzzleSidebar /> */}

        <div
            style={{
                flex: 1,
                padding: "40px",
                position: "relative",
            }}
        >
            {currentPuzzle <= 7 && (
              <button
                className="absolute right-10 top-[68px] z-10 rounded-lg border border-cyan-500 bg-slate-950 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                onClick={() => setDismissedStoryPuzzle(0)}
                type="button"
              >
                Story
              </button>
            )}

            {currentPuzzle && (
                <PuzzleRenderer puzzle={currentPuzzle} />
            )}

            {currentPuzzle && currentPuzzle !== 8 && (
                <AnswerBox puzzle={currentPuzzle} />
            )}
        </div>

        {/* <ArchivePanel /> */}
    </main>
    {currentPuzzle <= 7 && (
      <StoryModal
        isLoading={isStoryLoading}
        isOpen={isStoryOpen}
        onContinue={() => setDismissedStoryPuzzle(currentPuzzle)}
        story={stories[currentPuzzle]}
      />
    )}
    </ParticipantShell>
  );
}
