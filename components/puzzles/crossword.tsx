"use client";

import { useState } from "react";

type Cell = {
  row: number;
  col: number;
  number?: number;
  highlight?: boolean;
};

const ROWS = 18;
const COLS = 12;

const activeCells: Cell[] = [
  // ─────────────────────────
  // 1 — NODE (DOWN)
  // ─────────────────────────
  { row: 0, col: 7, number: 1 },
  { row: 1, col: 7 },
  { row: 2, col: 7, highlight: true },
  { row: 3, col: 7 },

  // ─────────────────────────
  // 2 — TORQUE (ACROSS)
  // ─────────────────────────
  { row: 1, col: 6, number: 2 },
  { row: 1, col: 7 },
  { row: 1, col: 8 },
  { row: 1, col: 9 },
  { row: 1, col: 10 },
  { row: 1, col: 11 },

  // ─────────────────────────
  // 3 — SYNTAX (DOWN)
  // ─────────────────────────
  { row: 2, col: 5, number: 3 },
  { row: 3, col: 5 },
  { row: 4, col: 5, highlight: true },
  { row: 5, col: 5 },
  { row: 6, col: 5, },
  { row: 7, col: 5 },

  // ─────────────────────────
  // 4 — BYTE (ACROSS)
  // ─────────────────────────
  { row: 3, col: 4, number: 4 },
  { row: 3, col: 5 },
  { row: 3, col: 6 },
  { row: 3, col: 7 },

  // ─────────────────────────
  // 5 — GEAR (DOWN)
  // ─────────────────────────
  { row: 5, col: 1, number: 5 },
  { row: 6, col: 1 },
  { row: 7, col: 1, },
  { row: 8, col: 1 },

  // ─────────────────────────
  // 6 — MATRIX (ACROSS)
  // ─────────────────────────
  { row: 7, col: 0, number: 6, highlight: true },
  { row: 7, col: 1 },
  { row: 7, col: 2 },
  { row: 7, col: 3 },
  { row: 7, col: 4, highlight: true },
  { row: 7, col: 5 },

  // ─────────────────────────
  // 7 — NOZZLE (DOWN)
  // ─────────────────────────
  { row: 5, col: 8, number: 7 },
  { row: 6, col: 8 },
  { row: 7, col: 8 },
  { row: 8, col: 8 },
  { row: 9, col: 8 },
  { row: 10, col: 8 },

  // ─────────────────────────
  // 8 — FUSE (ACROSS)
  // ─────────────────────────
  { row: 10, col: 5, number: 8 },
  { row: 10, col: 6 },
  { row: 10, col: 7 },
  { row: 10, col: 8 },

  // ─────────────────────────
  // 9 — ALLOY (ACROSS)
  // ─────────────────────────
  { row: 6, col: 5, number: 9, highlight: true },
  { row: 6, col: 6 },
  { row: 6, col: 7 },
  { row: 6, col: 8 },
  { row: 6, col: 9 },

  // ─────────────────────────
  // 10 — SENSORS (DOWN)
  // ─────────────────────────
  { row: 10, col: 7, number: 10 },
  { row: 11, col: 7 },
  { row: 12, col: 7 },
  { row: 13, col: 7 },
  { row: 14, col: 7, highlight: true },
  { row: 15, col: 7 },
];

const clues = [
  [1, "A device or junction in a computer. A basic connection point, intersection in network or structure."],
  [2, "Force that causes an object to rotate about an axis."],
  [3, "The set of rules that defines how source code is written."],
  [4, "A unit of digital data equal to eight bits."],
  [5, "Used in machines to change speed or direction. A toothed wheel in a machine."],
  [6, "More than just a movie — it's rows and columns."],
  [7, "Outlet designed to increase the velocity of a fluid. A narrow tube or spout attached to the end of a pipe or hose to control the speed, direction, and shape of a flowing liquid or gas."],
  [8, "It blows so your appliances don't."],
  [9, "Material formed by mixing a metal with another element."],
  [10, 'The "eyes and ears" of an electronic system.'],
] as const;

export default function Crossword() {
  const [letters, setLetters] = useState<Record<string, string>>({});

  function handleChange(
    row: number,
    col: number,
    value: string
  ) {
    const key = `${row}-${col}`;

    const letter = value
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(-1);

    setLetters((prev) => ({
      ...prev,
      [key]: letter,
    }));
  }

  const cellMap = new Map(
    activeCells.map((cell) => [
      `${cell.row}-${cell.col}`,
      cell,
    ])
  );

  const extractionLetters = activeCells
    .filter((cell) => cell.highlight)
    .map(
      (cell) =>
        letters[`${cell.row}-${cell.col}`] ?? "_"
  );

  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div>
        <p className="text-sm font-semibold tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 01
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Whispering Crossword
        </h1>

        <p className="mt-4 max-w-3xl text-blue-950">
          The grid before you may look like ordinary code, but its structure holds the key to an unprecedented power source. 
          It may seem indecipherable to lesser minds, but it has found its match in an intelligence like yours
          Complete the crossword using the clues recovered
          from the damaged archive.
        </p>
      </div>

      {/* GRID + CLUES */}
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

        {/* GRID */}
        <div className="overflow-auto rounded-2xl border border-slate-300 bg-slate-50 p-6">

          <div
            className="mx-auto grid w-max"
            style={{
              gridTemplateColumns:
                `repeat(${COLS}, 42px)`,

              gridTemplateRows:
                `repeat(${ROWS}, 42px)`,
            }}
          >

            {Array.from({
              length: ROWS * COLS,
            }).map((_, index) => {

              const row = Math.floor(index / COLS);
              const col = index % COLS;

              const cell =
                cellMap.get(`${row}-${col}`);

              if (!cell) {
                return (
                  <div
                    key={`${row}-${col}`}
                    className="h-[42px] w-[42px]"
                  />
                );
              }

              const key = `${row}-${col}`;

              return (
                <div
                  key={key}
                  className={`relative h-[42px] w-[42px] border border-black ${
                    cell.highlight
                      ? "bg-yellow-200"
                      : "bg-white"
                  }`}
                >

                  {cell.number && (
                    <span className="absolute left-1 top-0 text-[10px] font-semibold text-blue-950">
                      {cell.number}
                    </span>
                  )}

                  <input
                    value={letters[key] ?? ""}
                    onChange={(e) =>
                      handleChange(
                        row,
                        col,
                        e.target.value
                      )
                    }
                    maxLength={1}
                    className="h-full w-full bg-transparent text-center text-xl font-bold uppercase outline-none text-blue-950"
                  />

                </div>
              );
            })}

          </div>

          {/* EXTRACTION */}
          <div className="mt-8 rounded-xl border border-yellow-400 bg-yellow-50 p-4">

            <p className="text-sm font-semibold text-blue-950">
              RECOVERED LETTER FRAGMENTS
            </p>

            <p className="mt-2 font-mono text-2xl tracking-[0.5em] text-blue-950">
              {extractionLetters.join("")}
            </p>

            <p className="mt-2 text-sm text-blue-950">
              The highlighted cells contain the fragments of the next key.
              Rearrange them into a meaningful word and enter it below.
            </p>

          </div>

        </div>

        {/* CLUES */}
        <aside className="rounded-2xl border border-slate-300 bg-slate-50 p-6">

          <h2 className="text-xl font-semibold text-blue-950">
            Clues
          </h2>

          <div className="mt-5 space-y-4">

            {clues.map(([number, clue]) => (
              <div key={number}>

                <p className="text-sm font-semibold text-blue-950">
                  {number}. {clue}
                </p>

              </div>
            ))}

          </div>

        </aside>

      </div>

    </section>
  );
}