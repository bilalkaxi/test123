"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
    const router = useRouter()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(e: any) {
        e.preventDefault()

        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        })

        if (res?.ok) {
            router.push("/dashboard")
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-80 flex flex-col gap-4">
                <div className="flex flex-col text-center">
                    <h1 className="text-5xl  mr-4 ">Sign In</h1>
                    <h1 className="text-5xl  mr-4 text-purple-500">RunSteady</h1>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        placeholder="Email"
                        className="border p-2 "
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="border p-2"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="bg-purple-500 text-white p-2">
                        Login
                    </button>
                </form>

                <hr />

                <button
                    onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                    className="border p-2 bg-orange-700"
                >
                    Login with Google
                </button>

                <button
                    onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                    className="border p-2 bg-gray-600"
                >
                    Login with GitHub
                </button>

            </div>
        </div>
    )
}
