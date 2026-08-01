"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";

type ArchiveItem = {
  id: number;
  name: string;
  description: string;
  category: string;
  keywords: string;
  filename: string;
  fileType: string;
};

type Props = {
  archives: ArchiveItem[];
};

export default function ArchiveSearch({
  archives,
}: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(archives.map((archive) => archive.category))
      ).sort(),
    ];
  }, [archives]);

  const fuse = useMemo(
    () =>
      new Fuse(archives, {
        threshold: 0.35,
        ignoreLocation: true,
        keys: [
          {
            name: "name",
            weight: 0.4,
          },
          {
            name: "description",
            weight: 0.25,
          },
          {
            name: "category",
            weight: 0.15,
          },
          {
            name: "keywords",
            weight: 0.2,
          },
        ],
      }),
    [archives]
  );

  const results = useMemo(() => {
    let filtered =
      query.trim().length > 0
        ? fuse.search(query).map((result) => result.item)
        : archives;

    if (category !== "All") {
      filtered = filtered.filter(
        (archive) => archive.category === category
      );
    }

    return filtered;
  }, [archives, category, fuse, query]);

  return (
    <div className="space-y-8">

      {/* SEARCH */}
      <div className="rounded-2xl border border-slate-300 p-6">

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search references, keywords, topics..."
          className="w-full rounded-xl border border-slate-300 p-4 text-slate-700 outline-none focus:border-slate-500"
        />

        {/* CATEGORIES */}
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 text-sm ${
                category === item
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* RESULTS */}
      <div className="space-y-4">

        <p className="text-sm text-slate-500">
          {results.length} reference
          {results.length === 1 ? "" : "s"} found
        </p>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-slate-300 p-8 text-center">
            <p className="text-slate-600">
              No matching reference found.
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Try another keyword or category.
            </p>
          </div>
        ) : (
          results.map((archive) => (
            <div
              key={archive.id}
              className="rounded-2xl border border-slate-300 p-6 transition hover:shadow-sm"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold text-slate-800">
                      {archive.name}
                    </h2>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                      {archive.fileType}
                    </span>
                  </div>

                  <p className="mt-2 text-slate-600">
                    {archive.description}
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    {archive.category}
                  </p>
                </div>

                <div className="flex shrink-0 gap-3">
                  <a
                    href={`/archive/${encodeURIComponent(
                      archive.filename
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    Open
                  </a>

                  <a
                    href={`/archive/${encodeURIComponent(
                      archive.filename
                    )}`}
                    download
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Download
                  </a>
                </div>

              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}