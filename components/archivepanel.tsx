"use client";

export default function ArchivePanel() {
    return (
        <aside
            style={{
                width: "260px",
                borderLeft: "1px solid #444",
                padding: "20px",
            }}
        >
            <h2>Archives</h2>

            <p>Available References</p>

            <ul
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    marginTop: "20px",
                }}
            >
                <li>📄 Research Journal.pdf</li>

                <li>📄 Library Notes.pdf</li>

                <li>🖼 Security Photograph</li>

                <li>🎵 Audio Transmission</li>

                <li>🎥 CCTV Footage</li>
            </ul>
        </aside>
    );
}