"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage() {

    const router = useRouter();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    async function login() {
        setError("");

        const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            username,
            password,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error);
            return;
        }

        router.replace("/admin");
    }

    return (

        <main
            style={{
                maxWidth: "400px",
                margin: "100px auto",
            }}
        >

            <h1>Admin Login</h1>

            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={login}>
                Login
            </button>

            <p>{error}</p>

        </main>
    );
}