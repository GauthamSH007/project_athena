"use client";

import { useGame } from "@/lib/gamecontext";
import PuzzleRenderer from "@/components/puzzlerenderer";
import AnswerBox from "@/components/answerbox";
//import ArchivePanel from "@/components/archivepanel";
//import PuzzleSidebar from "@/components/puzzlesidebar";
import ParticipantShell from "@/components/participantShell";

export default function GamePage() {
  const { currentPuzzle } = useGame();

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
            }}
        >
            <PuzzleRenderer puzzle={currentPuzzle} />

            {currentPuzzle !== 8 && (
                <AnswerBox
                puzzle={currentPuzzle}
                />
            )}
        </div>

        {/* <ArchivePanel /> */}
    </main>
    </ParticipantShell>
  );
}