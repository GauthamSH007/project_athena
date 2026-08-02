"use client";

import { useEffect, useState } from "react";

type Props = {

    onComplete:()=>void;

};

export default function MemoryRestore({onComplete}:Props){

    const [progress,setProgress]=useState(0);

    useEffect(()=>{

        const timer=setInterval(()=>{

            setProgress((p)=>{

                if(p>=100){

                    clearInterval(timer);

                    setTimeout(onComplete,1500);

                    return 100;

                }

                return p+5;

            });

        },80);

        return ()=>clearInterval(timer);

    },[onComplete]);

    return(

        <div
        style={{
            marginTop:"40px",
            padding:"30px",
            border:"2px solid #00ff99",
            background:"#101010",
            color:"#00ff99"
        }}>

            <h2>RESTORING MEMORY...</h2>

            <progress
                value={progress}
                max={100}
                style={{
                    width:"100%"
                }}
            />

            <p>

            {progress<30 && "Searching the Archive..."}

            {progress>=30 && progress<60 && "Decrypting Memory..."}

            {progress>=60 && progress<90 && "Recovering Voice Log..."}

            {progress>=90 && "Memory Restored..."}

            </p>

        </div>

    );

}
