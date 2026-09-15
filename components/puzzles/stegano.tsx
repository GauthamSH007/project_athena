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
      {/*<div className="rounded-2xl border border-slate-300 bg-slate-950/50 p-7 text-slate-200">

        <p className="leading-8">
          Memory_07 opens to a single, faded black-and-white
          photograph of the library's main reading hall from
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

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          Static crackles as the ghost whispers:
          <br />
          Memories fade... Photographs don't.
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

        <p className="mt-5 border-l-2 border-slate-600 pl-5 font-mono italic text-slate-400">
          The ghost breaks its silence one last time:
          <br />
          Some memories aren't stored in what you can see...
          They're hidden in what everyone forgets to look at.
        </p>

      </div>*/}

      {/* IMAGE */}
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-black p-4">
        <Image
          src="/images/Mem07.jpg"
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
          href="/images/Mem07.jpg"
          download="Memory_07.jpg"
          className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
        >
          Download Evidence
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* HINT */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">

          <h2 className="text-xl font-semibold text-blue-950">
            Hint
          </h2>

          <p className="mt-4 text-blue-950">
            On exploring this encrypted image, you discover a hidden artifact you may use to unlock the secret behind this image.
          </p>

          <p className="mt-2 text-blue-950">
            Sometimes there is more hidden with the picture than
            inside it.
          </p>

        </div>

        {/* METADATA DECODER */}
        <div className="rounded-2xl border border-amber-400 bg-slate-950 p-6 text-slate-200">

          <p className="text-xs tracking-[0.35em] text-amber-400">
            A LOST GADGET
          </p>

          <div className="mt-6 space-y-3 font-mono">

            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Name</span>
              <span className="text-white">?????</span>
            </div>

            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Type</span>
              <span className="text-emerald-400">Digital Forensics Device</span>
            </div>

            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Rarity</span>
              <span className="text-red-400">S-Class</span>
            </div>

            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Status</span>
              <span className="text-yellow-300">Recovered</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Compatibility</span>
              <span className="text-cyan-400">Digital Evidence</span>
            </div>

          </div>

          <a
            href="/toolMetadata"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 block rounded-xl bg-amber-500 py-3 text-center font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Equip gadget
          </a>

        </div>
      </div>

      {/* HELP YOURSELF */}
      {/*<div className="rounded-2xl border border-slate-300 p-6">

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
*/}

      {/* OBJECTIVE */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <h2 className="text-xl font-semibold text-blue-950">
          Objective
        </h2>

        <p className="mt-3 text-sm text-blue-950">
          Run the normalized recovery key by the system to the Finale.
        </p>

      </div>

    </section>
  );
}
