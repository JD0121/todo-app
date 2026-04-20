import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const data = await req.json();

  const updated = await prisma.task.update({
    where: { id: Number(id) },
    data: {
      title: data.title,
      completed: data.completed,
    },
  });

  return Response.json(updated);
}

// Delete task
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.task.delete({
    where: { id: Number(id) },
  });

  return Response.json({ message: "Task deleted" });
}
