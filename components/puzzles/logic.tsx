"use client";

import Image from "next/image";
import { useState } from "react";

const challenges = [
  {
    id: 1,
    title: "Circuit Alpha",
    description:
      "Trace the signals through the logic gates and determine outputs A, B, C and D.",
    image: "/images/ckt1.png",
  },
  {
    id: 2,
    title: "Circuit Beta",
    description:
      "Analyze the second circuit using the supplied logic-gate references.",
    image: "/images/ckt2.png",
  },
  {
    id: 3,
    title: "Circuit Gamma",
    description:
      "Determine the final four-bit output from the recovered circuit.",
    image: "/images/ckt3.png",
  },
];

type Outputs = {
  [key: string]: string;
};

const extractionMap = [
  { circuit: 1, output: "A" },
  { circuit: 1, output: "B" },
  { circuit: 1, output: "C" },
  { circuit: 1, output: "D" },

  { circuit: 2, output: "A" },
  { circuit: 2, output: "B" },
  { circuit: 2, output: "C" },
  { circuit: 2, output: "D" },

  { circuit: 3, output: "A" },
  { circuit: 3, output: "B" },
  { circuit: 3, output: "C" },
  { circuit: 3, output: "D" },
];

export default function Logic() {
  const [outputs, setOutputs] = useState<Outputs>({});

  function updateOutput(
    circuit: number,
    output: string,
    value: string
  ) {
    const cleanValue = value
      .replace(/[^01]/g, "")
      .slice(-1);

    setOutputs((prev) => ({
      ...prev,
      [`${circuit}-${output}`]: cleanValue,
    }));
  }

  function getOutput(
    circuit: number,
    output: string
  ) {
    return outputs[`${circuit}-${output}`] ?? "";
  }

  const extraction = extractionMap
    .map(
      ({ circuit, output }) =>
        getOutput(circuit, output) || "_"
    )
    .join("");

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 06
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Circuit of Life Support
        </h1>

        <p className="mt-4 max-w-3xl text-blue-950">
          Three damaged logic circuits remain active. Trace
          every signal and determine the outputs A, B, C and D
          for each circuit.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Mission
        </h2>

        <p className="mt-3 text-blue-950">
          Enter only <strong>0</strong> or <strong>1</strong> for
          each output.
        </p>

        <p className="mt-3 text-sm font-semibold text-blue-950">
          Search the Archives for AND, OR and NOT truth tables
          if needed.
        </p>
      </div>

      {challenges.map((challenge) => (
        <section
          key={challenge.id}
          className="rounded-2xl border border-slate-300 p-6"
        >
          <h2 className="text-xl font-semibold text-blue-950">
            {challenge.title}
          </h2>

          <p className="mt-3 text-blue-950">
            {challenge.description}
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border bg-slate-50 p-4">
            <Image
              src={challenge.image}
              alt={`Logic circuit ${challenge.id}`}
              width={1200}
              height={800}
              className="mx-auto h-auto w-full object-contain"
            />
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3">
            {["A", "B", "C", "D"].map((output) => (
              <label
                key={output}
                className="rounded-xl border p-4 text-center"
              >
                <span className="block text-sm font-semibold text-blue-950">
                  Output {output}
                </span>

                <input
                  value={getOutput(challenge.id, output)}
                  onChange={(e) =>
                    updateOutput(
                      challenge.id,
                      output,
                      e.target.value
                    )
                  }
                  inputMode="numeric"
                  maxLength={1}
                  className="mt-3 w-full rounded-lg border p-3 text-center text-xl font-bold text-blue-950 outline-none"
                />
              </label>
            ))}
          </div>
        </section>
      ))}

      <div className="rounded-2xl border border-yellow-400 bg-yellow-50 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Final Extraction
        </h2>

        <p className="mt-2 text-sm text-blue-950">
          The outputs are rearranged according to the recovered
          extraction pattern.
        </p>

        <div className="mt-5 rounded-xl bg-slate-950 p-5 font-mono text-2xl font-bold tracking-[0.35em] text-green-400">
          {extraction}
        </div>

        <p className="mt-3 text-sm text-blue-950">
          Copy the completed extraction and enter it in the
          verification box below.
        </p>
      </div>
    </section>
  );
}