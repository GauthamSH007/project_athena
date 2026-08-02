import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { prisma } from "@/lib/prisma";

export default async function PuzzleManager() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const puzzles = await prisma.puzzle.findMany({
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>Puzzle Manager</h1>
      <Link
          href="/admin"
          className="rounded-lg border px-4 py-2 text-sm text-slate-700"
      >
        ← Back to Admin
      </Link>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "30px",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Answer</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {puzzles.map((puzzle) => (
            <tr key={puzzle.id}>
              <td>{puzzle.id}</td>

              <td>{puzzle.title}</td>

              <td>{puzzle.answer}</td>

              <td>
                <Link href={`/admin/puzzles/${puzzle.id}`}>
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
