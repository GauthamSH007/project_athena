import Link from "next/link";
import { redirect } from "next/navigation";

import AdminBackGuard from "@/components/adminBackGuard";
import Leaderboard from "@/components/admin/leaderboard";
import TeamManager from "@/components/admin/teamManager";
import EventControl from "@/components/admin/eventControl";

import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";

export default async function AdminPage() {

  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <main
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <AdminBackGuard />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "35px",
        }}
      >
        <div>
          <h1>Ghost Protocol Admin Panel</h1>

          <p style={{ marginTop: "8px" }}>
            Welcome, Administrator.
          </p>
        </div>

        <form action="/api/admin/logout" method="POST">
          <button
            type="submit"
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          >
            Logout
          </button>
        </form>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >

        <Link
          href="/admin/puzzles"
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <AdminCard
            title="Puzzle Manager"
            description="Edit puzzle statements and answers."
          />
        </Link>

        <Link
          href="/admin/archives"
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <AdminCard
            title="Archive Manager"
            description="Manage archive files."
          />
        </Link>

        <Link
          href="/admin/players"
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <AdminCard
            title="Player Accounts"
            description="Add and remove team accounts."
          />
        </Link>

        <TeamManager />

        <Leaderboard />

        <EventControl />

        <AdminCard
          title="System Status"
          description="Monitor the event."
        />

      </div>

    </main>
  );
}

function AdminCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {

  return (

    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "20px",
      }}
    >

      <h2>{title}</h2>

      <p
        style={{
          marginTop: "8px",
        }}
      >
        {description}
      </p>

    </div>

  );

}
