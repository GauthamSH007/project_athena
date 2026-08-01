import { prisma } from "@/lib/prisma";
import ArchiveSearch from "@/components/archiveSearch";
import ParticipantShell from "@/components/participantShell";

export default async function ArchivePage() {
  const archives = await prisma.archiveItem.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <ParticipantShell>
    <main className="mx-auto max-w-6xl p-8">

      <div className="mb-10">
        <p className="text-sm tracking-[0.3em] text-slate-400">
          GHOST PROTOCOL ARCHIVE
        </p>

        <h1 className="mt-2 text-4xl font-bold text-slate-800">
          Archives
        </h1>

        <p className="mt-4 max-w-3xl text-slate-600">
          Every recovered reference is stored here. Search the
          archive whenever a puzzle requires additional knowledge.
        </p>
      </div>

      <ArchiveSearch archives={archives} />

    </main>
    </ParticipantShell>
  );
}