import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    message: "Hello from Prisma + SQLite!",
    users,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email } = body as { name: string; email: string };

  const user = await prisma.user.create({
    data: { name, email },
  });

  return NextResponse.json(user, { status: 201 });
}
