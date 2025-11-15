import prisma from "@/lib/prisma";
import { hash } from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, email, roleId, password } = body;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) { return NextResponse.json({ error: "Email already registered" }, { status: 400 }); }

    const hashedPassword = await hash(password, 10);
    const registeredUser =  await prisma.user.create({
      data: { username, email, roleId, password: hashedPassword },
    });
    return NextResponse.json({ success: true, registeredUser });
  } catch (err) {
    console.log(err)
    return NextResponse.json({ error: "Failed to register user" }, { status: 500 });
  }
}

