"use client";

import { useEffect, useState } from "react";

type Progress = {

    highestUnlocked: number;

    totalPuzzles: number;

    percentage: number;

    finished: boolean;

};

export default function ProgressBar() {

    const [progress, setProgress] =
        useState<Progress | null>(null);

    useEffect(() => {

        async function load() {

            const response =
                await fetch("/api/progress");

            const data =
                await response.json();

            setProgress(data);

        }

        load();

    }, []);

    if (!progress) return null;

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-700
                bg-slate-900
                p-6
            "
        >

            <div className="flex justify-between">

                <div>

                    <p
                        className="
                            text-xs
                            tracking-[0.35em]
                            uppercase
                            text-emerald-400
                        "
                    >
                        Restoration Progress
                    </p>

                    <h2
                        className="
                            mt-2
                            text-2xl
                            font-bold
                            text-white
                        "
                    >
                        {progress.highestUnlocked}
                        {" / "}
                        {progress.totalPuzzles}
                        {" Memories"}
                    </h2>

                </div>

                <div
                    className="
                        text-3xl
                        font-black
                        text-emerald-400
                    "
                >
                    {progress.percentage}%
                </div>

            </div>

            <div
                className="
                    mt-5
                    h-2
                    overflow-hidden
                    rounded-full
                    bg-slate-800
                "
            >

                <div

                    className="
                        h-full
                        rounded-full
                        bg-emerald-500
                        transition-all
                        duration-700
                    "

                    style={{
                        width:
                            `${progress.percentage}%`,
                    }}

                />

            </div>

        </div>

    );

}