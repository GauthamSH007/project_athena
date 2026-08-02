"use client";

export default function Research() {
  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div>
        <p className="text-sm tracking-[0.3em] text-slate-400">
          MEMORY FRAGMENT 03
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          The Forgotten Research
        </h1>

        <p className="mt-4 max-w-3xl text-slate-600">
          A forgotten research dossier has resurfaced inside the
          archive. At first glance it appears to be nothing more
          than an ordinary scientific paper.
        </p>
      </div>

      {/* STORY */}
      <div className="rounded-2xl border border-slate-300 bg-slate-950 p-7 text-slate-200">

        <p className="leading-8">
          The paper discusses relativity, gravity, quantum
          mechanics and Einstein&apos;s thought experiments.
        </p>

        <p className="mt-5 leading-8">
          Yet something feels wrong.
        </p>

        <p className="mt-5 leading-8">
          Certain letters throughout the document have been
          deliberately emphasized. They appear insignificant
          individually, but together they form something far more
          deliberate.
        </p>

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          &quot;This paper was altered after it was archived.&quot;
        </p>

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          &quot;The message is not written in the paper.&quot;
          <br />
          &quot;It is hiding inside it.&quot;
        </p>

        <p className="mt-5 leading-8">
          Extract the emphasized letters in the order in which
          they appear. Then search the Archives for the cipher
          that can make sense of what you have recovered.
        </p>

        <p className="mt-5 border-l-2 border-red-700 pl-5 font-mono italic text-red-400">
          &quot;Someone expected the reader to recognize the cipher.&quot;
        </p>

      </div>

      {/* RESEARCH DOSSIER */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-slate-400">
              RECOVERED DOCUMENT
            </p>

            <h2 className="mt-2 text-xl font-semibold">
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
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">

        <h2 className="text-xl font-semibold text-slate-700">
          Hidden Extraction
        </h2>

        <p className="mt-3 text-slate-600">
          Assemble the emphasized letters in reading order.
          Do not enter the encrypted string directly into the
          verification field. First determine which cipher was
          used.
        </p>

        <div className="mt-5 rounded-xl bg-slate-950 p-5 text-center font-mono text-2xl font-bold tracking-[0.25em] text-green-400">
          _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _
        </div>

      </div>

      {/* HELP YOURSELF */}
      <div className="rounded-2xl border border-slate-300 p-6">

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

      </div>

    </section>
  );
}
