import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { getStats } from "@/lib/queries";
import { TaskList } from "@/components/task-list";

export default async function Page() {
  const user = await requireUser();
  const [s, recent, upcoming] = await Promise.all([
    getStats(user.id),
    prisma.task.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.task.findMany({ where: { userId: user.id, status: { not: "COMPLETED" }, dueDate: { gte: new Date() } }, orderBy: { dueDate: "asc" }, take: 5 }),
  ]);
  const stats: [string, number | string][] = [["Total", s.total], ["Completed", s.completed], ["Pending", s.pending], ["In progress", s.inProgress], ["Overdue", s.overdue], ["Due today", s.today], ["Completion", `${s.pct}%`]];
  return (<>
    <h1 className="text-2xl font-semibold">Welcome back, {user.name ?? user.email}</h1>
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(([k, v]) => (<div key={k} className="card !p-4"><p className="text-sm muted">{k}</p><p className="text-2xl font-semibold">{v}</p></div>))}
    </div>
    <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ background: "var(--line)" }}><div className="h-full" style={{ width: `${s.pct}%`, background: "var(--accent)" }} /></div>
    <h2 className="mt-8 mb-3 font-semibold">Recent tasks</h2><TaskList tasks={recent} empty="No tasks yet." />
    <h2 className="mt-8 mb-3 font-semibold">Upcoming deadlines</h2><TaskList tasks={upcoming} empty="No upcoming deadlines." />
  </>);
}
