import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { prisma } from "@/lib/prisma";
import ArchiveManager from "@/components/archiveManager";

export default async function ArchiveManagerPage() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const archives = await prisma.archiveItem.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="mx-auto max-w-6xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm tracking-[0.3em] text-slate-400">
            GHOST PROTOCOL
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-800">
            Archive Manager
          </h1>

          <p className="mt-3 text-slate-600">
            Manage the references available to participants.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-lg border px-4 py-2 text-sm text-slate-700"
        >
          ← Back to Admin
        </Link>
      </div>

      <ArchiveManager
        initialArchives={archives}
      />
    </main>
  );
}
