"use client";

import Link from "next/link";

const pages = [
  { name: "Home", href: "/", unlocked: true },

  { name: "Archive 1", href: "/page1", unlocked: true },

  { name: "Archive 2", href: "/page2", unlocked: false },

  { name: "Archive 3", href: "/page3", unlocked: false },

  { name: "Archive 4", href: "/page4", unlocked: false },

  { name: "Archive 5", href: "/page5", unlocked: false },

  { name: "Archive 6", href: "/page6", unlocked: false },

  { name: "Archive 7", href: "/page7", unlocked: false },

  { name: "Archive 8", href: "/page8", unlocked: false },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "260px",
        background: "#121212",
        color: "white",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <h2>PROJECT ATHENA</h2>

      <hr />

      {pages.map((page) =>
        page.unlocked ? (
          <p key={page.href}>
            <Link href={page.href}>🔓 {page.name}</Link>
          </p>
        ) : (
          <p
            key={page.href}
            style={{
              opacity: 0.4,
            }}
          >
            🔒 {page.name}
          </p>
        )
      )}
    </aside>
  );
}