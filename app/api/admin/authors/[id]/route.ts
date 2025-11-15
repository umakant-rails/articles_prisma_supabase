import { NextResponse } from "next/server";
import { getAdmin } from "@/app/api/auth/getCurrentUser";
import prisma from "@/lib/prisma";

export async function GET(request: Response, { params }: { params: { id: string } }) {
  try {
    const authorId = Number(params.id);
    const author = await prisma.author.findFirst({
      where: {id: authorId}
    })

    if (!author) {
      return NextResponse.json(
        { success: false, message: "Author not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, author });
  } catch (error) {
    console.error("Error fetching author:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const {user, response} = await getAdmin();
    if(response) return response;

    const { id } = await context.params;
    const authorId = await Number(id);
    const body = await request.json();
    const { name, biography } = body;

    if (!authorId) {
      return NextResponse.json(
        { success: false, message: "Invalid author ID" },
        { status: 400 }
      );
    }

    const updatedAuthor = await prisma.author.update({
      where: {id: authorId},
      data: {name, biography}
    })
    return NextResponse.json({ success: true, author: updatedAuthor });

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
    const {user, response} = await getAdmin();
    if(response) return response;
    
    const { id } = await context.params;
    const authorId = Number(id);

    if (isNaN(authorId)) {
      return NextResponse.json(
        { success: false, message: "Invalid author ID" },
        { status: 400 }
      );
    }

    const author  = prisma.author.findFirst({where: {id: authorId}});
    const deletedAuthor = await prisma.author.deleteMany({ where: {id: authorId} })

    if (deletedAuthor.count === 0) {
      return NextResponse.json(
        { success: false, message: "Author not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Author deleted successfully",
      author
    });
  } catch (error) {
    console.error("Error deleting author:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
