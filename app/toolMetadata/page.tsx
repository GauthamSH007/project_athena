"use client";

import * as exifr from "exifr";
import { useEffect, useState } from "react";

type Metadata = {
  fileName: string;
  fileSize: string;
  fileType: string;
  lastModified: string;

  camera?: string;
  software?: string;
  author?: string;
  comment?: string;
  gps?: string;
  width?: number;
  height?: number;
};

export default function MetadataDecoder() {

  const [metadata, setMetadata] =
    useState<Metadata | null>(null);
  const [preview, setPreview] =
    useState<string | null>(null);
  const [previewType, setPreviewType] =
    useState<string | null>(null);
  const [rawMetadata, setRawMetadata] =
    useState("");
  const [search, setSearch] = useState("");

  const [filteredRaw, setFilteredRaw] =
    useState("");

    async function handleUpload(
        e: React.ChangeEvent<HTMLInputElement>
        ) {

        const file = e.target.files?.[0];

        if (!file) {
            setPreview(null);
            setPreviewType(null);
            setMetadata(null);
            setRawMetadata("");
            setFilteredRaw("");
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);
        setPreviewType(file.type);

        const exif =
            await exifr.parse(file).catch(() => null);
        const raw =
            await exifr.parse(file, true)
                .catch(() => null);

            const rawText =
                raw
                    ? JSON.stringify(raw, null, 2)
                    : "No metadata found.";

            setRawMetadata(rawText);
            setFilteredRaw(rawText);

        setMetadata({

            fileName: file.name,

            fileSize:
            (file.size / 1024).toFixed(2) + " KB",

            fileType: file.type,

            lastModified:
            new Date(file.lastModified)
                .toLocaleString(),

            camera:
            exif?.Model,

            software:
            exif?.Software,

            author:
            exif?.Artist,

            comment:
              exif?.ImageDescription ?? "Not Available",

            gps:
              exif?.latitude && exif?.longitude
                  ? `${exif.latitude.toFixed(4)}, ${exif.longitude.toFixed(4)}`
                  : "Not Available",

            width:
              exif?.ImageWidth ??
              exif?.width ??
              "Not Available",

            height:
                exif?.ImageHeight ??
                exif?.height ??
                "Not Available",

        });


    }
    useEffect(() => {
      return () => {
        if (preview) {
          URL.revokeObjectURL(preview);
        }
      };
    }, [preview]);

    useEffect(() => {

        if (!search) {

            setFilteredRaw(rawMetadata);

            return;

        }

        const regex = new RegExp(
            search.replace(
            /[-\/\\^$*+?.()|[\]{}]/g,
            "\\$&"
            ),
            "gi"
        );

        const highlighted =
            rawMetadata.replace(
            regex,
            (match) =>
                `<<${match}>>`
            );

        setFilteredRaw(highlighted);

    }, [search, rawMetadata]);

  return (

    <main className="metadata-space min-h-screen bg-transparent text-white">

      <div className="mx-auto max-w-5xl p-10">

        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">
          Athena Forensics
        </p>

        <h1 className="mt-3 text-5xl font-black">
          Metadata Recovery Tool
        </h1>

        <p className="mt-4 text-slate-400">
          Upload an archive file to inspect its digital metadata.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900/50 p-8">

          <input
            type="file"
            onChange={handleUpload}
            className="block"
          />

        </div>

        {metadata && (
          <>
            <div
              className="
                mt-10
                grid
                gap-8
                lg:grid-cols-2
              "
            >

              {/* LEFT */}

              <div
                className="
                  rounded-2xl
                  border
                  border-slate-700
                  bg-slate-900/30
                  p-6
                "
              >

                <h2 className="text-2xl font-bold">
                  Evidence Preview
                </h2>

                <div
                  className="
                    mt-6
                    flex
                    min-h-[420px]
                    items-center
                    justify-center
                    rounded-xl
                    bg-slate-950
                  "
                >

                  {preview && previewType?.startsWith("image/") && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="
                        max-h-[400px]
                        rounded-lg
                        object-contain
                      "
                    />
                  )}

                  {preview && previewType === "application/pdf" && (
                    <iframe
                      src={preview}
                      className="h-[420px] w-full rounded-lg"
                    />
                  )}

                  {preview && previewType && !previewType.startsWith("image/") && previewType !== "application/pdf" && (
                    <p className="text-slate-400">
                      Preview is not available for this file type.
                    </p>
                  )}

                </div>

              </div>

              {/* RIGHT */}

              <div
                className="
                  rounded-2xl
                  border
                  border-slate-700
                  bg-slate-900/30
                  p-8
                "
              >

                <h2 className="text-2xl font-bold">
                  Metadata
                </h2>

                <table className="mt-6 w-full">

                  <tbody>

                    <Row
                      label="Filename"
                      value={metadata.fileName}
                    />

                    <Row
                      label="File Size"
                      value={metadata.fileSize}
                    />

                    <Row
                      label="File Type"
                      value={metadata.fileType}
                    />

                    <Row
                      label="Last Modified"
                      value={metadata.lastModified}
                    />

                    <Row
                      label="Camera"
                      value={metadata.camera ?? "Not Available"}
                    />

                    <Row
                      label="Software"
                      value={metadata.software ?? "Not Available"}
                    />

                    <Row
                      label="Author"
                      value={metadata.author ?? "Not Available"}
                    />

                    <Row
                      label="Comment"
                      value={metadata.comment ?? "Not Available"}
                    />

                    <Row
                      label="GPS"
                      value={metadata.gps ?? "Not Available"}
                    />

                    <Row
                      label="Width"
                      value={
                        metadata.width
                          ? metadata.width.toString()
                          : "Not Available"
                      }
                    />

                    <Row
                      label="Height"
                      value={
                        metadata.height
                          ? metadata.height.toString()
                          : "Not Available"
                      }
                    />

                  </tbody>

                </table>

              </div>

            </div>

            {/* RAW METADATA */}

            {/*<div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-8">

              <div className="mb-6">

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search metadata..."
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-950
                    px-5
                    py-3
                    text-white
                    outline-none
                    focus:border-emerald-400
                  "
                />

              </div>

              <h2 className="text-2xl font-bold">
                Raw Metadata
              </h2>

              <pre
                className="
                  mt-6
                  max-h-[450px]
                  overflow-auto
                  rounded-xl
                  bg-slate-950
                  p-6
                  text-xs
                  text-emerald-400
                "
              >
                {filteredRaw
                  .split("<<")
                  .map((part, index) => {
                    const pieces = part.split(">>");

                    if (pieces.length === 2) {
                      return (
                        <span key={index}>
                          <mark className="bg-yellow-400 text-black">
                            {pieces[0]}
                          </mark>
                          {pieces[1]}
                        </span>
                      );
                    }

                    return part;
                  })}
              </pre>

            </div>*/}

            <div className="mt-10 rounded-2xl border border-emerald-500/40 bg-slate-900/70 p-8">

              <center><p className="text-sm uppercase tracking-[0.35em] text-emerald-400">
                ARCHIVE RESTORATION PROTOCOL
              </p></center>

              <center><p className="mt-6 leading-8 text-slate-300">
                Recovered fragments have been distributed across multiple
                metadata identities.
              </p></center>

              <center><p className="mt-5 leading-8 text-slate-300">
                The original transmission can only be reconstructed by
                arranging every recovered fragment according to the
                <br></br>
                <span className="font-semibold text-emerald-400">
                  {" "}alphabetical order of its metadata field.
                </span></p></center>
              

              <div className="mt-6 rounded-xl border border-red-500/40 bg-red-950/20 p-5">

                <p className="font-mono text-red-300">
                  WARNING // ARCHIVE INTEGRITY CHECK
                </p>

                <p className="mt-3 leading-7 text-slate-300">
                  Incomplete reconstruction will produce corrupted
                  intelligence.
                </p>

              </div>

            </div>
          </>
        )}
      </div>
    </main>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <tr className="border-b border-slate-800">
      <td className="py-4 font-semibold text-emerald-400">
        {label}
      </td>

      <td className="py-4 text-slate-300 break-all">
        {value}
      </td>
    </tr>
  );
}
