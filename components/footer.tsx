"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/the-finale") {
    return null;
  }

  return (
    <footer className="border-t mt-auto">

      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between">

        <p className="text-sm text-gray-500">
          ©project athena2026 presents THE GHOST PROTOCOL. All rights reserved.
        </p>
        <p className="text-sm text-gray-500">
          Developed by GauthamSubramanianHariram
        </p>

        <p className="text-sm text-gray-500">
          Built for Techshethra . RSET NDLI
        </p>

      </div>

    </footer>
  );
}



/*export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">

        <div className="flex flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <div>
            <p className="font-semibold text-slate-700">
              Project Athena
            </p>

            <p className="mt-1">
              Ghost Protocol
            </p>
          </div>

          <div className="text-left md:text-center">
            <p>
              Developed by{" "}
              <span className="font-semibold text-slate-700">
                Gautham Subramanian H
              </span>
            </p>

            <p className="mt-1">
              Launched for Techshethra · NDLI
            </p>
          </div>

          <div className="text-left md:text-right">
            <p>Launched 2026</p>
            <p className="mt-1 text-xs text-slate-400">
              Offline Investigation Platform
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}*/
