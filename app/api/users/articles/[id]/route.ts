import { NextResponse } from "next/server";
import { getCurrentUser } from "@/app/api/auth/getCurrentUser";
import prisma from "@/lib/prisma";


export async function GET(request: Request, context : { params: { id: string } }) {
  try {
    const {user, response} = await getCurrentUser();
    if(response) return response;

    const { id } = await context.params;
    const articleId = await Number(id);
    const userId = user?.id as number;
    let article = null;

    if(user?.roleId === 1){
      article = await prisma.article.findFirst({
        where: {
          id: articleId
        },
      });
    } else {
      article = await prisma.article.findFirst({
        where: {
          id: articleId,
          userId: userId,
        },
      });
    }

    if (!article) {
      return NextResponse.json(
        { success: false, message: "Article not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, article });
  } catch (error) {
    console.error("Error fetching article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const {user, response} = await getCurrentUser();
    if(response) return response;

    const { id } = await context.params;
    const articleId = await Number(id);
    const body = await request.json();
    const { authorId, tagId, title, content } = body;
    const userId = user?.id as number;
    let updatedArticle = null;

    if (!articleId) {
      return NextResponse.json(
        { success: false, message: "Invalid article Id." },
        { status: 400 }
      );
    }
    if(user?.roleId === 1){
      updatedArticle = await prisma.article.update({
        where: { id: articleId },
        data: { authorId, tagId, title, content },
      });
    } else {
       updatedArticle = await prisma.article.update({
        where: { id: articleId, userId: userId, },
        data: { authorId, tagId, title, content },
      });
    }

    return NextResponse.json({ success: true, author: updatedArticle });

  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}


export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const {user, response} = await getCurrentUser();
    if(response) return response;

    const { id } = await context.params;
    const articleId = Number(id);
    const userId = user?.id as number;
    let deletedArticle = null;

    const article = await prisma.article.findFirst({
      where: {
        id: articleId,
        userId: userId,
      },
    });

    if(user?.roleId === 1){
      deletedArticle = await prisma.article.deleteMany({
        where: {id: articleId}
      })
    } else {
      deletedArticle = await prisma.article.deleteMany({
        where: {id: articleId, userId}
      })
    }

    if (deletedArticle.count === 0) {
      return NextResponse.json(
        { success: false, message: "Article not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Article deleted successfully",
      author: article,
    });
  } catch (error) {
    console.error("Error deleting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}