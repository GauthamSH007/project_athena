export default function Atbash() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 05
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Cipher of the Seance
        </h1>

        <p className="mt-4 max-w-3xl text-blue-950">
          A message has been recovered from the archive, but its
          meaning has been deliberately concealed.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-300 bg-slate-950 p-8">
        <p className="text-sm font-semibold tracking-wider text-blue-50">
          ENCRYPTED MESSAGE
        </p>

        <p className="mt-6 break-all font-mono text-2xl font-bold tracking-[0.18em] text-green-400">
          HVEVIVWXLMHXRLFHMVHH
        </p>
      </div>

      <div className="rounded-2xl border border-slate-300 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Help Yourself
        </h2>

        <p className="mt-3 text-blue-950">
          Search the archives for decryptions and test the available
          methods against the encrypted message.
        </p>

        <p className="mt-4 text-sm text-blue-950">
          One of the references contains the method needed to
          recover the original message.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-300 p-6">
        <h2 className="text-xl font-semibold text-blue-950">
          Verification
        </h2>

        <p className="mt-3 text-blue-950">
          Once you believe you have decoded the message, enter
          the recovered phrase below to run it by the system.
        </p>
      </div>
    </section>
  );
}