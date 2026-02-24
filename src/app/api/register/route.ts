import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"

const prisma = new PrismaClient()

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json()

        console.log(email, password);

        if (!email || !password) {
            return NextResponse.json(
                { error: "Missing Fields" },
                { status: 400 }
            )
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            )
        }

        const hashedPass = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: { email, name, password: hashedPass, },
        })
        return NextResponse.json(user)
    } catch (error) {
        return NextResponse.json(
            { error: "Somethings wrong" },
            { status: 500 }
        )
    }
}