import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

// Get all tasks
export async function GET() {
  const tasks = await prisma.task.findMany();
  return NextResponse.json(tasks);
}

// Create a new task
export async function POST(req: Request) {
  const data = await req.json();
  const newTask = await prisma.task.create({
    data: { title: data.title, completed: false },
  });
  return NextResponse.json(newTask);
}
