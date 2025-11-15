import { NextResponse } from "next/server";
import { getCurrentUser } from "../../auth/getCurrentUser";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const {user, response} = await getCurrentUser();
    if(response) return response;
    let articlesList = null;
    const userId = user?.id as number;

    if(user?.roleId === 1){
      articlesList = await prisma.article.findMany({
        include: {
          author: true,
          tag: true,
          user: true
        },
      });
    } else {
      articlesList = await prisma.article.findMany({
        where: {userId},
        include: {
          author: true,
          tag: true,
        },
      });
    }

    return NextResponse.json({ success: true, articles: articlesList });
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
    const {user, response} = await getCurrentUser();
    if(response) return response;

    let body = await request.json();
    const {title, content, authorId, tagId, userId} = body;
   
    if (!title || !authorId || !tagId) {
      return NextResponse.json(
        { success: false, message: "title, authorId and tagId are required" },
        { status: 400 }
      );
    }

    const newArticle =  await prisma.article.create({
      data: {title, content, authorId, tagId, userId },
    });

    return NextResponse.json({ success: true, article: newArticle });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
