import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import LogoutButton from "./logout-button"
export default async function DashboardPage() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/api/auth/signin")
    }

    return (
        <div className="flex min-h-screen bg-purple-00">
            <aside className="w-64 bg-black text-white p-6">
                <h2 className="text-xl font-bold mb-6">Dashboard</h2>
                <nav className="flex flex-col gap-4 text-purple-500">
                    <a href="#" className="hover:text-white">Home</a>
                    <a href="#" className="hover:text-white">Profile</a>
                    <a href="#" className="hover:text-white">Settings</a>
                </nav>
            </aside>

            <main className="flex-1 p-10">
                <div className="flex justify-between items-center mb-8">
                    <div className="bg-purple-800 shadow rounded p-2 m-2 max-w-100">
                        <h1 className="text-2xl font-bold">Welcome</h1>
                        <p className="text-white">{session.user?.name}</p>
                    </div>
                    <LogoutButton />
                </div>
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 shadow rounded">
                        <h3 className="font-bold">Users</h3>
                        <p className="text-2xl mt-2">1</p>
                    </div>
                    <div className="bg-white p-6 shadow rounded">
                        <h3 className="font-bold">Sessions</h3>
                        <p className="text-2xl mt-2">Active</p>
                    </div>
                    <div className="bg-white p-6 shadow rounded">
                        <h3 className="font-bold">Status</h3>
                        <p className="text-2xl mt-2">Secure</p>
                    </div>
                </div>
            </main>
        </div>
    )
}