import { NextResponse } from "next/server";
import { getAdmin } from "../../auth/getCurrentUser";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const authorsList = await prisma.author.findMany();

    return NextResponse.json({ success: true, authors: authorsList });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const {user, response} = await getAdmin();
    if(response) return response;

    const body = await request.json();
    const { name, biography } = body;

    const newAuthor = await prisma.author.create({
      data: {name, biography}
    })

    return NextResponse.json({ success: true, author: newAuthor });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}