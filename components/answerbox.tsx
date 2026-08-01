"use client";

import { useState } from "react";
import { useGame } from "@/lib/gamecontext";
import MemoryRestore from "./memoryrestore";

type Props = {
    puzzle: number;
};

export default function AnswerBox({ puzzle }: Props) {
    const [answer, setAnswer] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const {unlockPuzzle,highestUnlocked,} = useGame();
    
    async function verify() {
        setMessage("Checking archive...");

        try {
            const response = await fetch(
            `/api/puzzles/${puzzle}/verify`,
            {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({
                answer,
                }),
            }
            );

            const data = await response.json();

            if (!response.ok) {
            setMessage(`👽 ${data.error}`);
            return;
            }

            if (data.correct) {
                if (puzzle !== highestUnlocked) {
                    setMessage("❗ Memory already restored.");
                    return;
                }
                setSuccess(true);
                setMessage("🎊 The spirit accepts your answer...");
            } 
            else {
            setSuccess(false);
            setMessage("👽 The spirit rejects your answer...");
            }
        } catch {
            setMessage("❌ Unable to contact the archive.");
        }
    }

    if (success) {
        return (
            <MemoryRestore
            onComplete={() => {
                unlockPuzzle(puzzle);

                setSuccess(false);
                setAnswer("");
                setMessage("");
                }}
            />
        );
    }

    return (
        /*<div style={{ marginTop: "40px" }}>
            <h3>Enter the Fragment</h3>

            <input
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="key"
                style={{
                    padding: "12px",
                    width: "300px",
                }}
            />

            <br />

            <button
                onClick={verify}
                style={{
                    marginTop: "15px",
                    padding: "10px 30px",
                }}
            >
                Verify
            </button>

            <p>{message}</p>
        </div>*/
        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                Memory Verification
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900">
                Recovered Key
            </h2>

            <p className="mt-3 text-slate-600">
                Enter the reconstructed keyword obtained from this memory.
            </p>

            <input
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Enter key"
                className="
                mt-8
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-5
                py-4
                text-center
                text-2xl
                font-bold
                uppercase
                tracking-[0.3em]
                text-slate-900
                outline-none
                transition
                focus:border-slate-900
                "
            />

            <button
                onClick={verify}
                className="
                mt-6
                w-full
                rounded-xl
                bg-slate-900
                py-4
                text-lg
                font-bold
                tracking-wider
                text-white
                transition
                hover:bg-slate-700
                hover:scale-[1.01]
                "
            >
                VERIFY MEMORY
            </button>

        </div>
    );
}
