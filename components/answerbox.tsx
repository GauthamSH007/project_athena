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
    const { refreshProgress } = useGame();
    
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

                if (data.newlyUnlocked) {
                    setSuccess(true);
                    setMessage("🎊 The spirit accepts your answer...");
                }else {
                    setSuccess(false);
                    setMessage("❗ Memory already restored.");
                }
            }else {
                setSuccess(false);
                setMessage(
                    data.message ??
                    "👽 The spirit rejects your answer..."
                );
            }
        } 
        catch {
            setMessage("❌ Unable to contact the archive.");
        }
    }

    if (success) {
        return (
            <MemoryRestore
            onComplete={async () => {
                await refreshProgress();

                setSuccess(false);
                setAnswer("");
                setMessage("");
                }}
            />
        );
    }

    return (
        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-white/15 bg-slate-950/75 p-8 text-slate-100 shadow-sm backdrop-blur-sm">

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                SYSTEM
            </p>

            <h2 className="mt-2 text-3xl font-black text-white">
                Recovered Key
            </h2>

            <p className="mt-3 text-slate-300">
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
                border-slate-600
                bg-slate-900
                px-5
                py-4
                text-center
                text-2xl
                font-bold
                uppercase
                tracking-[0.3em]
                text-white
                outline-none
                transition
                focus:border-cyan-400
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
            <p className="mt-4 text-center text-sm text-slate-300">
                {message}
            </p>
        </div>
    );
}
