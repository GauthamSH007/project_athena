import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <Link href="/" className="flex items-center">
          <img
            src="/logos/ndli.png"
            alt="NDLI logo"
            className="h-10 w-auto"
          />
        </Link>

        <div className="flex gap-6">

          <Link href="/">
            Home
          </Link>

          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/admin">
            Admin
          </Link>

          <Link href="/archive">
            Archive
          </Link>

        </div>

      </div>

    </nav>
  );
}