"use client";

import Crossword from "./puzzles/crossword";
import Research from "./puzzles/research";
import Morse from "./puzzles/morse";
import Atbash from "./puzzles/atbash";
import Logic from "./puzzles/logic";
import Stegano from "./puzzles/stegano";
import Ccode from "./puzzles/Ccode";
import Finale from "./puzzles/finale";

type Props = {
  puzzle: number;
};

export default function PuzzleRenderer({ puzzle }: Props) {
  switch (puzzle) {
    case 1:
      return <Crossword />;

    case 3:
      return <Research />;

    case 2:
      return <Morse />;

    case 4:
      return <Ccode />;

    case 5:
      return <Atbash />;

    case 6:
      return <Logic />;

    case 7:
      return <Stegano />;

    case 8:
      return <Finale />;

    default:
      return <h2>Unknown Puzzle</h2>;
  }
}