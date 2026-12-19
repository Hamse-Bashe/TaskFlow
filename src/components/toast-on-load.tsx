"use client";
import { useEffect } from "react";
import { toast } from "sonner";
export function ToastOnLoad({ kind }: { kind?: string }) {
  useEffect(() => { if (kind === "created") toast.success("Task created"); if (kind === "updated") toast.success("Task updated"); }, [kind]);
  return null;
}
