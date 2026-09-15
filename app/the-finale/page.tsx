import { readFile } from "node:fs/promises";
import path from "node:path";
import FinaleActions from "@/components/finaleActions";

async function getFinaleStory() {
  const stories = await readFile(path.join(process.cwd(), "data", "Stories.txt"), "utf8");
  return stories.split(/\n\s*FINALE\s*\n/i)[1]?.trim() ?? "Final transmission unavailable.";
}

export default async function TheFinalePage() {
  const story = await getFinaleStory();

  return (
    <main className="finale-screen relative min-h-screen overflow-hidden bg-[#05070d] px-6 py-16 text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(56,189,248,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />

      <section className="relative z-10 mx-auto max-w-4xl">
        <header className="border-b border-cyan-300/25 pb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-cyan-300">IMF secure transmission</p>
          <h1 className="mt-5 text-4xl font-black uppercase tracking-[0.2em] text-white md:text-6xl">THE FINALE</h1>
          <div className="mx-auto mt-7 h-px w-40 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        </header>

        <article className="finale-reveal mt-12 rounded-2xl border border-cyan-200/20 bg-slate-950/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-md md:p-10">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" /> Video feed recovered
          </div>
          <div className="mt-8 whitespace-pre-line font-serif text-lg leading-9 text-slate-200 md:text-xl md:leading-10">{story}</div>
        </article>

        <FinaleActions />

        <footer className="mt-10 text-center font-mono text-xs uppercase tracking-[0.3em] text-cyan-200/70">Guardian protocol initialized</footer>
      </section>
    </main>
  );
}
