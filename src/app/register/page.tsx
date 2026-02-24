"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')

    const handleSubmit = async (e: any) => {
        e.preventDefault()

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
        })

        if (res.ok) {
            router.push("/api/auth/signin")
        }
    }
    return (
        <>
            <div className="flex min-h-screen items-center justify-center">
                <div className="flex flex-col text-center">
                    <h1 className="text-5xl  mr-4 ">Sign Up with</h1>
                    <h1 className="text-5xl  mr-4 text-purple-500">RunSteady</h1>

                </div>
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 w-80"
                >

                    <input
                        placeholder="Name"
                        className="border p-2"
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input
                        placeholder="Email"
                        type="email"
                        className="border p-2"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        className="border p-2"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="bg-purple-500 text-white p-2">
                        Register
                    </button>
                </form>
            </div>
        </>
    )
}