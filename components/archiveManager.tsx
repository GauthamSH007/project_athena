"use client";

import { useState } from "react";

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
  initialArchives: ArchiveItem[];
};

export default function ArchiveManager({
  initialArchives,
}: Props) {
  const [archives, setArchives] = useState(initialArchives);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [uploading, setUploading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const [uploadName, setUploadName] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadCategory, setUploadCategory] = useState("");
  const [uploadKeywords, setUploadKeywords] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [keywords, setKeywords] = useState("");

  const [message, setMessage] = useState("");

  function startEditing(item: ArchiveItem) {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setCategory(item.category);
    setKeywords(item.keywords);
    setMessage("");
  }

  function cancelEditing() {
    setEditingId(null);
    setMessage("");
  }

  async function deleteArchive(id: number) {
    const confirmed = window.confirm(
        "Delete this reference permanently?"
    );

    if (!confirmed) return;

    setMessage("Deleting...");

    const response = await fetch(`/api/archive/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
        setMessage(`🤙🏻 ${data.error}`);
        return;
    }

    setArchives((current) =>
        current.filter((item) => item.id !== id)
    );

    setMessage("👌🏻 Archive deleted.");
    }

  async function uploadArchive() {
    if (!uploadFile) {
        setMessage("❌ Choose a file first.");
        return;
    }

    setUploading(true);
    setMessage("Uploading...");

    const formData = new FormData();

    formData.append("file", uploadFile);
    formData.append("name", uploadName);
    formData.append("description", uploadDescription);
    formData.append("category", uploadCategory);
    formData.append("keywords", uploadKeywords);

    const response = await fetch("/api/archive", {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    setUploading(false);

    if (!response.ok) {
        setMessage(`❌ ${data.error}`);
        return;
    }

    setArchives((current) =>
        [...current, data.archive].sort((a, b) =>
        a.name.localeCompare(b.name)
        )
    );

    setUploadName("");
    setUploadDescription("");
    setUploadCategory("");
    setUploadKeywords("");
    setUploadFile(null);
    setShowUpload(false);

    setMessage("✅ Reference uploaded.");
    }

  async function saveChanges() {
    if (editingId === null) return;

    setMessage("Saving...");

    const response = await fetch(
      `/api/archive/${editingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          category,
          keywords,
        }),
      }
    );

    
    const data = await response.json();

    if (!response.ok) {
      setMessage(`🤙🏻 ${data.error}`);
      return;
    }

    setArchives((current) =>
      current.map((item) =>
        item.id === editingId
          ? data.archive
          : item
      )
    );

    setEditingId(null);
    setMessage("👌🏻 Archive updated.");
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          onClick={() => setShowUpload((value) => !value)}
          className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white"
        >
          {showUpload ? "Cancel Upload" : "+ Add Reference"}
        </button>
      </div>
      {showUpload && (
        <div className="rounded-2xl border border-slate-300 p-6">
            <h2 className="text-xl font-semibold text-slate-800">
            Add Reference
            </h2>

            <div className="mt-5 space-y-4">

            <input
                value={uploadName}
                onChange={(e) => setUploadName(e.target.value)}
                placeholder="Reference name"
                className="w-full rounded-lg border p-3 text-slate-700"
            />

            <textarea
                value={uploadDescription}
                onChange={(e) =>
                setUploadDescription(e.target.value)
                }
                placeholder="Description"
                rows={4}
                className="w-full rounded-lg border p-3 text-slate-700"
            />

            <input
                value={uploadCategory}
                onChange={(e) =>
                setUploadCategory(e.target.value)
                }
                placeholder="Category"
                className="w-full rounded-lg border p-3 text-slate-700"
            />

            <input
                value={uploadKeywords}
                onChange={(e) =>
                setUploadKeywords(e.target.value)
                }
                placeholder="Keywords separated by spaces"
                className="w-full rounded-lg border p-3 text-slate-700"
            />

            <input
                type="file"
                onChange={(e) =>
                setUploadFile(e.target.files?.[0] ?? null)
                }
                className="w-full rounded-lg border p-3 text-slate-700"
            />

            <button
                onClick={uploadArchive}
                disabled={uploading}
                className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white disabled:opacity-50"
            >
                {uploading ? "Uploading..." : "Upload Reference"}
            </button>

            </div>
        </div>
        )}


      {archives.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-slate-300 p-6"
        >
          {editingId === item.id ? (
            <div className="space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Reference name"
                className="w-full rounded-lg border p-3 text-slate-700"
              />

              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                placeholder="Description"
                rows={4}
                className="w-full rounded-lg border p-3 text-slate-700"
              />

              <input
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                placeholder="Category"
                className="w-full rounded-lg border p-3 text-slate-700"
              />

              <input
                value={keywords}
                onChange={(e) =>
                  setKeywords(e.target.value)
                }
                placeholder="Keywords, separated by spaces"
                className="w-full rounded-lg border p-3 text-slate-700"
              />

              <div className="flex gap-3">
                <button
                  onClick={saveChanges}
                  className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white"
                >
                  Save
                </button>

                <button
                  onClick={cancelEditing}
                  className="rounded-lg border px-5 py-2 text-slate-700"
                >
                  Cancel
                </button>
                
                <button
                onClick={() => deleteArchive(item.id)}
                className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600"
                >
                Delete
                </button>

              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  {item.name}
                </h2>

                <p className="mt-2 text-slate-600">
                  {item.description}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {item.category} · {item.fileType}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Keywords: {item.keywords || "None"}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.filename}
                </p>
              </div>

              <div className="flex gap-3">
                <a
                  href={`/archive/${encodeURIComponent(
                    item.filename
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border px-4 py-2 text-sm font-semibold text-slate-700"
                >
                  Open
                </a>

                <button
                  onClick={() => startEditing(item)}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                >
                  Edit
                </button>
              </div>
            </div>
          )}
        </div>
      ))}

      {message && (
        <p className="text-sm text-slate-600">
          {message}
        </p>
      )}
    </div>
  );
}