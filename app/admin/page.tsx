import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminBackGuard from "@/components/adminBackGuard";
import Leaderboard from "@/components/admin/leaderboard";
import TeamManager from "@/components/admin/teamManager";
import EventControl from "@/components/admin/eventControl";

import {
  COOKIE_NAME,
  isValidAdminToken,
} from "@/lib/admin-auth";

export default async function AdminPage() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!isValidAdminToken(token)) {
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
          <Leaderboard />

          <AdminCard
            title="Archive Manager"
            description="Manage user references"
          />
        </Link>

        <AdminCard
          title="Player Accounts"
          description="Manage user accounts."
        />

        <TeamManager />

        <AdminCard
          title="Event Control"
          description="Reset progress or manage event state."
        />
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

      <p style={{ marginTop: "8px" }}>
        {description}
      </p>
    </div>
  );
}