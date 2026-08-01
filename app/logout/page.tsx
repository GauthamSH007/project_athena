"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    async function handleLogout() {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
        });
      } finally {
        // Always return to login even if the API fails.
        router.replace("/login");
      }
    }

    handleLogout();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className="text-slate-500">
        Closing investigation session...
      </p>
    </main>
  );
}