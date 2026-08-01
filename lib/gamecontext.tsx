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
  loading: boolean;

  refreshProgress: () => Promise<void>;
  goToPuzzle: (puzzle: number) => Promise<void>;
};

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [loading, setLoading] = useState(true);

  const [currentPuzzle, setCurrentPuzzle] = useState(1);

  const [highestUnlocked, setHighestUnlocked] = useState(1);

  async function refreshProgress() {
    try {
      const response = await fetch("/api/progress", {
        cache: "no-store",
      });

      if (!response.ok) {
        return;
      }

      const progress = await response.json();

      setCurrentPuzzle(progress.currentPuzzle);
      setHighestUnlocked(progress.highestUnlocked);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshProgress();
  }, []);

  async function goToPuzzle(puzzle: number) {
    if (
      puzzle < 1 ||
      puzzle > highestUnlocked
    ) {
      return;
    }

    setCurrentPuzzle(puzzle);
  }

  /*async function unlockPuzzle(
    puzzleId: number
  ) {

    if (puzzleId !== highestUnlocked) {
      return false;
    }

    if (highestUnlocked >= 8) {
      return false;
    }

    const nextPuzzle =
      highestUnlocked + 1;

    const finished =
      nextPuzzle === 8;

    await fetch("/api/progress", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({

        highestUnlocked: nextPuzzle,

        currentPuzzle: nextPuzzle,

        finished,

        finishTime: finished
          ? new Date()
          : null,

      }),
    });

    setHighestUnlocked(nextPuzzle);

    setCurrentPuzzle(nextPuzzle);

    return true;
  }*/

  if (loading) {
    return null;
  }

  return (
    <GameContext.Provider
      value={{
        currentPuzzle,
        highestUnlocked,
        loading,

        refreshProgress,

        goToPuzzle,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {

  const context =
    useContext(GameContext);

  if (!context) {
    throw new Error(
      "GameProvider missing"
    );
  }

  return context;
}