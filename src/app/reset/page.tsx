"use client"

import { useState } from "react"

export default function ResetPage() {
    const [email, setEmail] = useState("")
    async function submit() {
        await fetch("/api/reset-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        })

        alert("Reset link sent !")
    }

    return (
        <>
            <div className="flex min-h-screen items-center justify-center">
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col text-center">
                        <h1 className="text-5xl   ">Reset</h1>
                        <h1 className="text-3xl ">Your</h1>
                        <h1 className="text-5xl text-purple-500 mb-3 ">Password</h1>
                    </div>
                    <input
                        placeholder="Email"
                        className="border p-2"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button onClick={submit} className="bg-purple-500 text-white p-2">
                        Send Reset Link
                    </button>
                </div>
            </div>
        </>
    )
}