import { redirect } from "next/navigation";

import PlayerAccountsManager from "@/components/admin/playerAccountsManager";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import { prisma } from "@/lib/prisma";

export default async function PlayerAccountsPage() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const teams = await prisma.team.findMany({
    select: {
      id: true,
      displayName: true,
      username: true,
    },
    orderBy: { id: "asc" },
  });

  return <PlayerAccountsManager initialTeams={teams} />;
}
