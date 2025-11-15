import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const authorsList = await prisma.author.findMany();
    const tagsList = await prisma.tag.findMany();
    
    return NextResponse.json({ success: true, authors: authorsList, tags: tagsList });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}