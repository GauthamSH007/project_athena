"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = Cookies.get("athena_logged_in");

    if (!loggedIn) {
      router.replace("/login");
    }
  }, [router]);

  return <>{children}</>;
}