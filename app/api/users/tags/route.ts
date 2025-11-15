import { NextResponse } from "next/server";
import { getAdmin } from "../../auth/getCurrentUser";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const tagsList = await prisma.tag.findMany();

    return NextResponse.json({ success: true, tags: tagsList });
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
    const { name } = body;
    
    const newTag = await prisma.tag.create({ data: {name} }) 

    return NextResponse.json({ success: true, tag: newTag });
  } catch (error) {
    console.error("Error inserting article:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}