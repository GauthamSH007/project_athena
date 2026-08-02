"use client";

import Image from "next/image";

export default function Stegano() {
  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div>
        <p className="text-sm tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 07
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Spectral Image
        </h1>
      </div>

      {/* STORY */}
      <div className="rounded-2xl border border-slate-300 bg-slate-50 p-7 text-blue-950">

        <p className="leading-8">
          Memory_07 opens to a single, faded black-and-white
          photograph of the library&apos;s main reading hall from
          decades ago.
        </p>

        <p className="mt-5 leading-8">
          While the scene appears ordinary—students studying,
          librarians reshelving—an unsettling anomaly stands near
          an arched window: a blurred, faceless figure holding a
          book.
        </p>

        <p className="mt-5 leading-8">
          Sunlight pours through the glass, yet this figure casts
          no shadow.
        </p>

        <p className="mt-5 border-l-2 border-slate-500 pl-5 italic text-blue-950">
          Static crackles as the ghost whispers:
          <br />
          &quot;Memories fade... Photographs don&apos;t.&quot;
        </p>

        <p className="mt-5 leading-8">
          The image flickers violently. For an instant, the figure
          vanishes—then reappears a step closer, staring directly
          out of the frame at you.
        </p>

        <p className="mt-5 leading-8">
          Paranoia forces you to check the empty room around you.
          But when you look back, the photograph has reset.
        </p>

        <p className="mt-5 leading-8">
          Zooming in reveals intentional digital artifacts and
          micro-imperfections across the visual matrix.
        </p>

        <p className="mt-5 border-l-2 border-slate-500 pl-5 italic text-blue-950">
          The ghost breaks its silence one last time:
          <br />
          &quot;Some memories aren&apos;t stored in what you can see...
          They&apos;re hidden in what everyone forgets to look at.&quot;
        </p>

      </div>

      {/* IMAGE */}
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-black p-4">
        <Image
          src="/images/stegano.png"
          alt="Recovered black and white library photograph"
          width={1400}
          height={900}
          className="mx-auto h-auto w-full max-w-5xl object-contain"
          priority
        />
      </div>

      {/* DOWNLOAD */}
      <div className="flex justify-center">
        <a
          href="/images/stegano.png"
          download="Memory_07.png"
          className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
        >
          Download Evidence
        </a>
      </div>

      {/* HINT */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">

        <h2 className="text-xl font-semibold text-blue-950">
          Hint
        </h2>

        <p className="mt-4 text-blue-950">
          The secret isn&apos;t only in what you can see.
        </p>

        <p className="mt-2 text-blue-950">
          Sometimes there is more hidden with the picture than
          inside it.
        </p>

      </div>

      {/* HELP YOURSELF */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <h2 className="text-xl font-semibold">
          Help Yourself
        </h2>

        <p className="mt-3 text-blue-950">
          Search the Archives for material related to:
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {[
            "Metadata",
            "EXIF",
            "XMP",
            "PNG Metadata",
            "Image Forensics",
            "Steganography",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm text-blue-950"
            >
              {item}
            </span>
          ))}
        </div>

      </div>

      {/* OBJECTIVE */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <h2 className="text-xl font-semibold">
          Objective
        </h2>

        <p className="mt-3 text-sm text-blue-950">
          Enter the recovered message in the verification box to the Finale.
        </p>

      </div>

    </section>
  );
}
