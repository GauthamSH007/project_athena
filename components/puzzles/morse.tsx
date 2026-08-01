"use client";

export default function Morse() {
  const morseMessage =
    "- .... . -.-- / .-.. --- -.-. -.- . -.. / -- . / .. -. / " +
    "- .... . / -... .- ... . -- . -. - / " +
    "- .... . / ..-. .. .-. . .-- .- .-.. .-.. / " +
    ".-- .. .-.. .-.. / -. --- - / .... --- .-.. -.. / " +
    "-- . / - .... . / - .-. ..- - .... / " +
    ".. ... / .... .. -.. -.. . -. / .. -. / " +
    ".--. .- .--. . .-. / ... . - / " +
    "-- -.-- / .-. . ... - .-.. . ... ... / " +
    "... --- ..- .-.. / ..-. .-. . .";

  return (
    <section className="space-y-8">

      <div>
        <p className="text-sm tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 02
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Phantom Transmission
        </h1>

        <p className="mt-4 max-w-3xl text-blue-950">
          A corrupted transmission has been recovered from the
          archive. The message is encoded entirely in Morse.
          Listen carefully, decode the transmission, and recover
          the message left by the Phantom Archivist.
        </p>
      </div>

      {/* AUDIO */}
      <div className="rounded-2xl border border-slate-300 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Recovered Transmission
        </h2>

        <p className="mt-2 text-sm text-blue-950">
          Use headphones if available. The transmission may
          contain information hidden in the signal.
        </p>

        <audio
          className="mt-6 w-full"
          controls
          preload="auto"
        >
          <source
            src="/audio/morse.wav"
            type="audio/wav"
          />

          Your browser does not support audio playback.
        </audio>
      </div>

      {/* MORSE TEXT */}
      <div className="rounded-2xl border border-slate-300 bg-slate-950 p-6">
        <p className="text-sm font-semibold tracking-wider text-blue-950">
          TRANSMISSION DATA
        </p>

        <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-lg font-bold leading-9 tracking-wider text-green-400">
          {morseMessage}
        </pre>
      </div>

      {/* INSTRUCTIONS */}
      <div className="rounded-2xl border border-slate-300 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Objective
        </h2>

        <p className="mt-3 text-blue-950">
          Decode the transmission completely. Enter the decoded
          message into the verification box below.
        </p>

        <p className="mt-4 text-sm text-blue-950">
          The answer is not case-sensitive.
        </p>
      </div>

    </section>
  );
}