import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { CATEGORIES, STATUSES } from "@/lib/validation";

export type View = "all" | "today" | "upcoming" | "completed";
export type Params = { q?: string; status?: string; category?: string; sort?: string };

const dayStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const dayEnd = () => { const d = dayStart(); d.setDate(d.getDate() + 1); return d; };

export function getTasks(userId: string, view: View, sp: Params) {
  const where: Prisma.TaskWhereInput = { userId };
  if (view === "today") Object.assign(where, { dueDate: { gte: dayStart(), lt: dayEnd() }, status: { not: "COMPLETED" } });
  if (view === "upcoming") Object.assign(where, { dueDate: { gte: dayEnd() }, status: { not: "COMPLETED" } });
  if (view === "completed") where.status = "COMPLETED";
  if (sp.q) where.title = { contains: sp.q, mode: "insensitive" };
  if (sp.status && (STATUSES as readonly string[]).includes(sp.status)) where.status = sp.status as never;
  if (sp.category && (CATEGORIES as readonly string[]).includes(sp.category)) where.category = sp.category as never;
  const orderBy: Prisma.TaskOrderByWithRelationInput =
    sp.sort === "oldest" ? { createdAt: "asc" } : sp.sort === "due" ? { dueDate: { sort: "asc", nulls: "last" } } : { createdAt: "desc" };
  return prisma.task.findMany({ where, orderBy });
}

export async function getStats(userId: string) {
  const now = new Date();
  const c = (w: Prisma.TaskWhereInput) => prisma.task.count({ where: { userId, ...w } });
  const [total, completed, pending, inProgress, overdue, today] = await Promise.all([
    c({}), c({ status: "COMPLETED" }), c({ status: "PENDING" }), c({ status: "IN_PROGRESS" }),
    c({ status: { not: "COMPLETED" }, dueDate: { lt: dayStart() } }),
    c({ status: { not: "COMPLETED" }, dueDate: { gte: dayStart(), lt: dayEnd() } }),
  ]);
  return { total, completed, pending, inProgress, overdue, today, pct: total ? Math.round((completed / total) * 100) : 0, now };
}
