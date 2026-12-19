"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { taskSchema } from "@/lib/validation";

type State = { error?: string } | undefined;

export async function createTask(_: State, fd: FormData): Promise<State> {
  const user = await requireUser();
  const p = taskSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!p.success) return { error: p.error.issues[0].message };
  await prisma.task.create({ data: { ...p.data, userId: user.id } });
  revalidatePath("/", "layout");
  redirect("/tasks?toast=created");
}
export async function updateTask(id: string, _: State, fd: FormData): Promise<State> {
  const user = await requireUser();
  const p = taskSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!p.success) return { error: p.error.issues[0].message };
  const r = await prisma.task.updateMany({ where: { id, userId: user.id }, data: p.data });
  if (r.count === 0) return { error: "Task not found." };
  revalidatePath("/", "layout");
  redirect("/tasks?toast=updated");
}
export async function completeTask(id: string) {
  const user = await requireUser();
  await prisma.task.updateMany({ where: { id, userId: user.id }, data: { status: "COMPLETED" } });
  revalidatePath("/", "layout");
}
export async function deleteTask(id: string) {
  const user = await requireUser();
  await prisma.task.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/", "layout");
}
