import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs"
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()
export async function POST(req: Request) {
    const { token, password } = await req.json()

    const resetToken = await prisma.passwordResetToken.findUnique({
        where: { token },
    })

    if (!resetToken || resetToken.expires < new Date()) {
        return NextResponse.json(
            { error: "invalid token" },
            { status: 400 }
        )
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
        where: { email: resetToken.email },
        data: { password: hashedPassword },
    })

    await prisma.passwordResetToken.delete({
        where: { token },
    })
    return NextResponse.json({ ok: true })
}