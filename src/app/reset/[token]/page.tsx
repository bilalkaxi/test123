"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"

export default function ResetPasswordPage() {
    const { token } = useParams()
    const router = useRouter()

    const [password, setPassword] = useState("")

    async function handleReset() {
        const res = await fetch("/api/reset-password/confirm", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, password })
        })

        if (res.ok) {
            alert("Password Updated")
            router.push('/login')
        } else {
            alert('invalid or expired token')
        }
    }

    return (
        <div className="flex min-h-screen justify-center items-center">
            <div className="flex flex-col gap-3 w-80">
                <div className="flex flex-col text-center">
                    <h1 className="text-5xl  mr-4 text-purple-500">RunSteady</h1>

                </div>

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleReset}
                    className="bg-purple-500 p-2 border">
                    Reset Password
                </button>
            </div>
        </div>
    )
}