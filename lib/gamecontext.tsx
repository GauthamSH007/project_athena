"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type GameContextType = {
  currentPuzzle: number;
  highestUnlocked: number;
  goToPuzzle: (puzzle: number) => void;
  unlockPuzzle: (puzzleId: number) => boolean;
};

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentPuzzle, setCurrentPuzzle] = useState(1);
  const [highestUnlocked, setHighestUnlocked] = useState(1);
  const [loaded, setLoaded] = useState(false);

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem("athena_progress");

    if (saved) {
      try {
        const progress = JSON.parse(saved);

        const savedHighest = Number(progress.highestUnlocked);

        if (
          savedHighest >= 1 &&
          savedHighest <= 8
        ) {
          setHighestUnlocked(savedHighest);
          setCurrentPuzzle(savedHighest);
        }
      } catch {
        console.error("Invalid saved Athena progress.");
      }
    }

    setLoaded(true);
  }, []);

  // Save progress
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "athena_progress",
      JSON.stringify({
        highestUnlocked,
        currentPuzzle,
      })
    );
  }, [highestUnlocked, currentPuzzle, loaded]);

  // Allow navigation only to unlocked puzzles
  function goToPuzzle(puzzle: number) {
    if (
      puzzle >= 1 &&
      puzzle <= highestUnlocked &&
      puzzle <= 8
    ) {
      setCurrentPuzzle(puzzle);
    }
  }

  // Unlock the next puzzle AND move to it. Only the latest unlocked puzzle can unlock the next one.
  function unlockPuzzle(puzzleId: number) {
    if (puzzleId !== highestUnlocked) {
      return false;
    }

    if (highestUnlocked >= 8) {
      return false;
    }

    const nextPuzzle = highestUnlocked + 1;

    setHighestUnlocked(nextPuzzle);
    setCurrentPuzzle(nextPuzzle);

    return true;
  }

  if (!loaded) {
    return null;
  }

  return (
    <GameContext.Provider
      value={{
        currentPuzzle,
        highestUnlocked,
        goToPuzzle,
        unlockPuzzle,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("GameProvider missing");
  }

  return context;
}