"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const current =
    pathname.startsWith("/archive")
      ? "Archives"
      : pathname.startsWith("/game")
      ? "Investigation"
      : "Home";

  function navClass(active: boolean) {
    return active
      ? "rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800"
      : "rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100";
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex h-20 items-center justify-between px-6 md:px-10">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Current Workspace
          </p>

          <p className="mt-1 text-lg font-bold text-slate-800">
            {current}
          </p>
        </div>

        <nav className="flex items-center gap-2">

          <Link
            href="/dashboard"
            className={navClass(pathname === "/dashboard")} transition-colors duration-200
          >
            Home
          </Link>

          <Link
            href="/archive"
            className={navClass(pathname.startsWith("/archive"))} transition-colors duration-200
          >
            Archives
          </Link>

          <Link
            href="/logout"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 transition-colors duration-200" 
          >
            Logout
          </Link>

        </nav>
      </div>
    </header>
  );
}