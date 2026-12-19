"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteTask } from "@/actions/tasks";

export function DeleteButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  return (
    <>
      <button className="btn-ghost text-red-500" onClick={() => setOpen(true)}>Delete</button>
      {open && (
        <div role="dialog" aria-modal className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <div className="card w-full max-w-sm" style={{ background: "var(--bg)" }}>
            <h2 className="font-semibold">Delete this task?</h2>
            <p className="text-sm muted mt-1">This can’t be undone.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
              <button className="btn !bg-red-600" disabled={pending}
                onClick={() => start(async () => { await deleteTask(id); toast.success("Task deleted"); setOpen(false); })}>
                {pending ? "Deleting…" : "Delete task"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
