import { PrismaClient } from "@prisma/client"
import { v4 as uuid } from "uuid"
import nodemailer from "nodemailer"
import { NextResponse } from "next/server"

const prisma = new PrismaClient()

export async function POST(req: Request) {
    const { email } = await req.json()

    const user = await prisma.user.findUnique({
        where: { email },
    })

    if (!user) {
        return NextResponse.json({ ok: true })
    }

    const token = uuid()

    await prisma.passwordResetToken.create({
        data: {
            email,
            token,
            expires: new Date(Date.now() + 3600000)
        }
    })

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    })

    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Password Reset",
        html: `
            
            <h1>Click here to reset your password</h1>
            <a href="http://localhost:3000/reset/${token}">Reset Password</a>
        `,
    })
    console.log(info);
    return NextResponse.json({ ok: true })
}