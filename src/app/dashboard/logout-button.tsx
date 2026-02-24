"use client"

import { signOut } from "next-auth/react"
export default function LogoutButton() {
    return (
        <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="bg-black text-purple-500 px-4 py-2 rounded">
            Logout
        </button>
    )
}