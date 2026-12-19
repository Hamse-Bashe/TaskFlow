import Link from "next/link";
import { completeTask } from "@/actions/tasks";
import { DeleteButton } from "@/components/delete-button";
import { CATEGORIES, STATUSES, label } from "@/lib/validation";
import type { Task } from "@prisma/client";

const statusColor = { PENDING: "bg-amber-500/15 text-amber-600", IN_PROGRESS: "bg-sky-500/15 text-sky-600", COMPLETED: "bg-emerald-500/15 text-emerald-600" };
const prioColor = { LOW: "bg-slate-400", MEDIUM: "bg-amber-500", HIGH: "bg-red-500" };

export function Filters({ sp, action }: { sp: Record<string, string | undefined>; action: string }) {
  return (
    <form action={action} className="flex flex-wrap gap-2 mb-5">
      <input name="q" defaultValue={sp.q} placeholder="Search by title" className="input max-w-52" />
      <select name="status" defaultValue={sp.status ?? ""} className="input w-auto"><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
      <select name="category" defaultValue={sp.category ?? ""} className="input w-auto"><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c} value={c}>{label(c)}</option>)}</select>
      <select name="sort" defaultValue={sp.sort ?? "newest"} className="input w-auto"><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="due">Due date</option></select>
      <button className="btn">Apply</button>
    </form>
  );
}

export function TaskList({ tasks, empty }: { tasks: Task[]; empty: string }) {
  if (!tasks.length) return (
    <div className="card text-center py-12"><p className="muted mb-4">{empty}</p><Link href="/tasks/new" className="btn">Add a task</Link></div>
  );
  return (
    <ul className="space-y-3">
      {tasks.map((t) => (
        <li key={t.id} className="card flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span title={`${label(t.priority)} priority`} className={`size-2.5 rounded-full ${prioColor[t.priority]}`} />
              <h3 className={`font-medium ${t.status === "COMPLETED" ? "line-through muted" : ""}`}>{t.title}</h3>
            </div>
            {t.description && <p className="text-sm muted mt-1">{t.description}</p>}
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className={`rounded-full px-2 py-0.5 ${statusColor[t.status]}`}>{label(t.status)}</span>
              <span className="rounded-full px-2 py-0.5 border" style={{ borderColor: "var(--line)" }}>{label(t.category)}</span>
              <span className="muted">{t.dueDate ? `Due ${t.dueDate.toLocaleDateString()}` : "No due date"}</span>
            </div>
          </div>
          <div className="flex gap-2">
            {t.status !== "COMPLETED" && <form action={completeTask.bind(null, t.id)}><button className="btn-ghost">Complete</button></form>}
            <Link href={`/tasks/${t.id}/edit`} className="btn-ghost">Edit</Link>
            <DeleteButton id={t.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}
