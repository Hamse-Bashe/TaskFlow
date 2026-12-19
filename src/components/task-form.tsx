"use client";
import { useActionState } from "react";
import { createTask, updateTask } from "@/actions/tasks";
import { CATEGORIES, PRIORITIES, STATUSES, label } from "@/lib/validation";
import type { Task } from "@prisma/client";

export function TaskForm({ task }: { task?: Task }) {
  const [state, action, pending] = useActionState(task ? updateTask.bind(null, task.id) : createTask, undefined);
  const sel = (name: string, opts: readonly string[], v?: string) => (
    <select name={name} defaultValue={v} className="input">{opts.map((o) => <option key={o} value={o}>{label(o)}</option>)}</select>
  );
  return (
    <form action={action} className="card max-w-xl space-y-4">
      <input name="title" defaultValue={task?.title} placeholder="Task title" className="input" required maxLength={120} />
      <textarea name="description" defaultValue={task?.description ?? ""} placeholder="Description (optional)" rows={3} className="input" />
      <div className="grid sm:grid-cols-2 gap-3">
        {sel("status", STATUSES, task?.status)}{sel("priority", PRIORITIES, task?.priority ?? "MEDIUM")}
        {sel("category", CATEGORIES, task?.category ?? "OTHER")}
        <input name="dueDate" type="date" defaultValue={task?.dueDate?.toISOString().slice(0, 10)} className="input" />
      </div>
      {state?.error && <p role="alert" className="text-sm text-red-500">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Saving…" : task ? "Save changes" : "Create task"}</button>
    </form>
  );
}
