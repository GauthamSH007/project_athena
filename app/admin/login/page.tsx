"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const response = await fetch(
        "/api/admin/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ??
          "Login failed."
        );
        setLoading(false);
        return;
      }

      router.replace("/admin");

    } catch {

      setError(
        "Unable to contact server."
      );

      setLoading(false);

    }
  }

  return (

    <main
      className="
      flex
      min-h-screen
      items-center
      justify-center
      bg-slate-950
      px-6
      "
    >

      <form
        onSubmit={handleLogin}
        className="
        w-full
        max-w-md
        rounded-2xl
        border
        border-slate-700
        bg-slate-900
        p-10
        shadow-2xl
        "
      >

        <p
          className="
          text-xs
          uppercase
          tracking-[0.35em]
          text-slate-500
          "
        >
          Ghost Protocol
        </p>

        <h1
          className="
          mt-3
          text-4xl
          font-black
          text-white
          "
        >
          Admin Desk
        </h1>

        <p
          className="
          mt-2
          text-sm
          text-slate-400
          "
        >
          Restricted Control Console
        </p>

        <div className="mt-10">

          <label
            className="
            mb-2
            block
            text-sm
            font-semibold
            text-slate-300
            "
          >
            Admin Password
          </label>

          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="
            w-full
            rounded-xl
            border
            border-slate-700
            bg-slate-800
            px-4
            py-3
            text-white
            outline-none
            transition
            focus:border-slate-500
            "
            placeholder="Enter password"
          />

        </div>

        {error && (

          <p
            className="
            mt-5
            text-sm
            font-medium
            text-red-400
            "
          >
            {error}
          </p>

        )}

        <button
          disabled={loading}
          className="
          mt-8
          w-full
          rounded-xl
          bg-white
          py-3
          font-bold
          text-slate-900
          transition
          hover:bg-slate-200
          disabled:cursor-not-allowed
          disabled:opacity-50
          "
        >
          {loading
            ? "Authenticating..."
            : "ENTER CONTROL PANEL"}
        </button>

      </form>

    </main>

  );
}