"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  id: number;
  title: string;
  description: string;
  answer: string;
};

export default function PuzzleEditor({
  id,
  title,
  description,
  answer,
}: Props) {
  const router = useRouter();

  const [newTitle, setNewTitle] = useState(title);
  const [newDescription, setNewDescription] = useState(description);
  const [newAnswer, setNewAnswer] = useState(answer);

  const [message, setMessage] = useState("");

  async function save() {
    setMessage("Saving...");

    const response = await fetch(`/api/puzzles/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: newTitle,
        description: newDescription,
        answer: newAnswer,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(`Error: ${data.error}`);
      return;
    }

    setMessage("✅ Puzzle saved successfully.");

    router.refresh();
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        marginTop: "30px",
      }}
    >
      <label>
        Title

        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
      </label>

      <label>
        Description

        <textarea
          rows={6}
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
      </label>

      <label>
        Answer

        <input
          value={newAnswer}
          onChange={(e) => setNewAnswer(e.target.value)}
        />
      </label>

      <button onClick={save}>
        Save Changes
      </button>

      <p>{message}</p>
    </div>
  );
}