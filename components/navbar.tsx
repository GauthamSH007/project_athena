"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ immersive = false }: { immersive?: boolean }) {
  const pathname = usePathname();

  const current =
    pathname.startsWith("/archive")
      ? "Archives"
      : pathname.startsWith("/game")
      ? "Investigation"
      : "Home";

  function navClass(active: boolean) {
    return active
      ? immersive
        ? "rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white"
        : "rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800"
      : immersive
        ? "rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white"
        : "rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100";
  }

  return (
    <header className={immersive ? "border-b border-white/15 bg-slate-950/65 backdrop-blur-sm" : "border-b border-slate-200 bg-white"}>
      <div className="flex h-20 items-center justify-between px-6 md:px-10">

        <div>
          <p className={immersive ? "text-xs font-semibold uppercase tracking-[0.25em] text-slate-400" : "text-xs font-semibold uppercase tracking-[0.25em] text-slate-400"}>
            Current Workspace
          </p>

          <p className={immersive ? "mt-1 text-lg font-bold text-white" : "mt-1 text-lg font-bold text-slate-800"}>
            {current}
          </p>
        </div>

        <nav className="flex items-center gap-2">

          <Link
            href="/dashboard"
            className={navClass(pathname === "/dashboard")}
          >
            Home
          </Link>

          <Link
            href="/archive"
            className={navClass(pathname.startsWith("/archive"))} 
          >
            Archives
          </Link>

          <Link
            href="/logout"
            className={immersive ? "rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white" : "rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 transition-colors duration-200"}
          >
            Logout
          </Link>

        </nav>
      </div>
    </header>
  );
}
