"use client";
import { useEffect, useRef, useState } from "react";

function ExtractionInput() {
  const LENGTH = 19;

  const [value, setValue] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const text = e.target.value
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, LENGTH);

    setValue(text);
  }

  return (
    <div
      className="
        mt-5
        rounded-xl
        bg-slate-950
        p-6
        cursor-text
        select-none
      "
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="characters"
        className="absolute left-[-9999px]"
      />

      <div className="flex justify-center gap-2 flex-wrap">

        {Array.from({ length: LENGTH }).map((_, i) => {

          const isCursor =
            i === value.length &&
            value.length < LENGTH;

          return (

            <div
              key={i}
              className="
                flex
                h-12
                w-10
                items-center
                justify-center
                border-b-2
                border-green-500
                font-mono
                text-2xl
                font-bold
                text-green-400
              "
            >
              {value[i]
                ? value[i]
                : isCursor
                  ? (cursorVisible ? "█" : "")
                  : ""}

                          </div>

                        );

                      })}

      </div>

    </div>
  );
}

export default function Research() {
  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div>
        <p className="text-sm tracking-[0.3em] text-slate-950">
          MEMORY FRAGMENT 03
        </p>

        <h1 className="mt-2 text-4xl font-bold text-slate-950">
          The Forgotten Research
        </h1>

        <p className="mt-4 max-w-3xl text-slate-600">
          A forgotten research dossier has resurfaced inside the
          archive. At first glance it appears to be nothing more
          than an ordinary scientific paper.
        </p>
      </div>

      {/* STORY */}
      <div className="rounded-2xl border border-slate-300 bg-slate-950/50 p-7 text-slate-200">

        <p className="leading-8">
          The paper discusses Wireless Sensor Networks, malicious node detection, APSO optimization, and secure routing under 
          high traffic conditions. At first glance, it appears to be an ordinary research article.
        </p>

        <p className="mt-5 leading-8">
          But something doesn't belong
        </p>

        <p className="mt-5 leading-8">
          Certain letters throughout the document have been deliberately emphasized. 
          Individually they seem accidental, but together they reveal a hidden transmission.
        </p>

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          "The archive was modified after publication."
        </p>

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          "The message is not written in the research."
          <br />
          "It is scattered through it."
        </p>

        <p className="mt-5 leading-8">
          Extract the emphasized letters in the exact order they appear.
          The recovered text is not the final answer.
        </p>

        <p className="mt-5 border-l-2 border-red-700 pl-5 font-mono italic text-red-400">
          Search the Archives for the decryption methods that can interpret what you've recovered.
        </p>

      </div>

      {/* RESEARCH DOSSIER */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-slate-950">
              RECOVERED DOCUMENT
            </p>

            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              The Forgotten Research
            </h2>
          </div>

          <a
            href="/puzzleArchive/researchArticle.pdf"
            download
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Download Research
          </a>
        </div>

        <p className="mt-5 text-sm text-slate-600">
          Inspect the document carefully. The emphasized letters
          form an encrypted message.
        </p>

      </div>

      {/* EXTRACTION */}
      <div className="rounded-2xl border border-amber-300 bg-slate-950/10 bg-amber-50 p-6">

        <h2 className="text-xl font-semibold text-slate-700">
          Hidden Extraction
        </h2>

        <p className="mt-3 text-slate-600 bg-slate-950/10">
          Assemble the emphasized letters in reading order.
          Determine which cipher was used.
          Enter the decrypted string into the verification field.
        </p>

        <ExtractionInput />

      </div>

      {/* HELP YOURSELF */}
      {/*<div className="rounded-2xl border border-slate-300 p-6">

        <h2 className="text-xl font-semibold">
          Help Yourself
        </h2>

        <p className="mt-3 text-slate-600">
          Search the Archives for references related to:
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {[
            "ROT13",
            "Caesar Cipher",
            "Substitution Cipher",
            "Encoding",
            "Classical Ciphers",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>

      </div>*/}

    </section>
  );
}
