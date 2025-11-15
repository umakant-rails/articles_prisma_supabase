import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request, context : { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const articleId = await Number(id);

    const article = await prisma.article.findFirst({
      where: {id: articleId},
      include: {
        author: true,
        tag: true,
      },
    })

    if (!article) {
      return NextResponse.json(
        { success: false, message: "Article not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, article: article });
  } catch (error) {
    console.error("Error fetching article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}