"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();

  const [teamName, setTeamName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    // CHANGE THIS PASSWORD
    if (password === "gp123") {
      Cookies.set("athena_logged_in", "true", {
        expires: 1,
      });

      Cookies.set("TeamName", teamName);

      router.push("/dashboard");
    } else {
      setError("Invalid credentials.");
    }
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/login.png')",
      }}
    >
      <div className="flex min-h-screen items-center justify-end px-8 md:px-20">

        {/* Login Card */}

        <div className="w-full max-w-md rounded-3xl border border-white/20 bg-black/40 p-10 shadow-2xl backdrop-blur-xl">

          {/* Logo */}

          <div className="flex justify-center">
            <img
              src="/logos/ndli.png"
              alt="Project Athena"
              className="h-16 object-contain"
            />
          </div>

          {/* Heading */}

          <p className="mt-8 text-center text-xs uppercase tracking-[0.35em] text-white/70">
            projectAthena-campaign2026
          </p>

          <p className="mt-6 text-center text-sm font-semibold tracking-[0.4em] text-white/70">
            RSET NDLI PRESENTS
          </p>

          <h1 className="mt-3 text-center text-5xl font-black leading-none text-white">
            THE GHOST
            <br />
            PROTOCOL
          </h1>

          <p className="mt-8 text-center text-sm leading-7 text-white/80">
            Welcome, Investigator.
            <br />
            The Athena Archive has remained sealed for decades.
            <br />
            Only authorized teams may continue the investigation.
          </p>

          {/* Login Form */}

          <form
            onSubmit={handleLogin}
            className="mt-10 space-y-5"
          >
            <input
              type="text"
              placeholder="TeamName"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
              className="w-full rounded-xl border border-white/20 bg-black/20 px-5 py-4 text-white placeholder:text-white/50 outline-none transition focus:border-white/50"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-white/20 bg-black/20 px-5 py-4 text-white placeholder:text-white/50 outline-none transition focus:border-white/50"
            />

            {error && (
              <p className="text-center text-sm font-semibold text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-white py-4 font-bold tracking-[0.2em] text-slate-900 transition-all duration-200 hover:scale-[1.02] hover:bg-slate-100 active:scale-[0.98]"
            >
              ENTER ARCHIVE
            </button>
          </form>

          <p className="mt-8 text-center text-xs italic text-white/60">
            "The archive remembers everything."
          </p>
        </div>
      </div>

      {/* Footer */}

      {/* <div className="absolute bottom-5 left-6 text-xs text-white/50">
        <p>Project Athena v1.0</p>
        <p>Developed by Gautham Subramanian H</p>
        <p>RSET • Techshethra 2026</p>
      </div> */}
    </div>
  );
}