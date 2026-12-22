import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

const ALLOWED_STATUSES = ["todo", "in-progress", "done"];

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await req.json();

  const existing = await prisma.task.findFirst({
    where: { id, user: { clerkId: userId } },
  });

  if (!existing) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  const status =
    typeof body.status === "string" && ALLOWED_STATUSES.includes(body.status)
      ? body.status
      : existing.status;

  const updated = await prisma.task.update({
    where: { id: existing.id },
    data: {
      title:
        typeof body.title === "string" && body.title.trim()
          ? body.title.trim()
          : existing.title,
      description:
        typeof body.description === "string"
          ? body.description.trim()
          : existing.description,
      status,
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  const existing = await prisma.task.findFirst({
    where: { id, user: { clerkId: userId } },
  });

  if (!existing) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  await prisma.task.delete({ where: { id: existing.id } });
  return NextResponse.json({ deleted: true });
}
