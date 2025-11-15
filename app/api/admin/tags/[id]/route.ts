import { NextResponse } from "next/server";
import { getAdmin } from "@/app/api/auth/getCurrentUser";
import prisma from "@/lib/prisma";

export async function GET(request: Response, { params }: { params: { id: string } }) {
  try {
    const tagId = Number(params.id);
    const result = await prisma.tag.findMany({ where: {id: tagId}});

    if (result.length === 0) {
      return NextResponse.json(
        { success: false, message: "Tag not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, tag: result[0] });
  } catch (error) {
    console.error("Error fetching tag:", error);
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
    const tagId = await Number(id);
    const body = await request.json();
    const { name } = body;

    if (!tagId) {
      return NextResponse.json(
        { success: false, message: "Invalid tag ID" },
        { status: 400 }
      );
    }

    const updatedTag = await prisma.tag.update({
      where: {id: tagId},
      data: { name}
    })
    return NextResponse.json({ success: true, tag: updatedTag });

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
    const tagId = Number(id);

    if (isNaN(tagId)) {
      return NextResponse.json(
        { success: false, message: "Invalid tag ID" },
        { status: 400 }
      );
    }
    
    const tag = prisma.tag.findFirst({ where: {id: tagId}});
    const deletedTag = await prisma.tag.deleteMany({ where: {id: tagId}})

    if (deletedTag.count === 0) {
      return NextResponse.json(
        { success: false, message: "Tag not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Tag deleted successfully",
      tag,
    });
  } catch (error) {
    console.error("Error deleting tag:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
