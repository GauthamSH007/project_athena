"use client";

import { useEffect, useState } from "react";

type Progress = {
    percentage: number;
};

export default function MiniProgressBar() {

    const [percentage, setPercentage] =
        useState(0);

    useEffect(() => {

        async function load() {

            const response =
                await fetch("/api/progress");

            const data =
                await response.json();

            setPercentage(data.percentage);

        }

        load();

    }, []);

    return (

        <div
            className="
                w-full
                overflow-hidden
                rounded-full
                bg-slate-800
                h-1.5
            "
        >

            <div
                className="
                    h-full
                    rounded-full
                    bg-emerald-500
                    transition-all
                    duration-1000 ease-out
                "
                style={{
                    width: `${percentage}%`,
                }}
            />

        </div>

    );

}