import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { TaskForm } from "@/components/task-form";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(); const { id } = await params;
  const task = await prisma.task.findFirst({ where: { id, userId: user.id } });
  if (!task) notFound();
  return (<><h1 className="text-2xl font-semibold mb-5">Edit task</h1><TaskForm task={task} /></>);
}
