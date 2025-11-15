import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const articlesList = await prisma.article.findMany({
      include: {
        author: true,
        tag: true,
      },
    });

    return NextResponse.json({ success: true, articles: articlesList });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
