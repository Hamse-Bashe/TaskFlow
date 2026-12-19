import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getTasks, type Params } from "@/lib/queries";
import { Filters, TaskList } from "@/components/task-list";
import { ToastOnLoad } from "@/components/toast-on-load";

export default async function Page({ searchParams }: { searchParams: Promise<Params & { toast?: string }> }) {
  const user = await requireUser(); const sp = await searchParams;
  const tasks = await getTasks(user.id, "all", sp);
  return (<>
    <ToastOnLoad kind={sp.toast} />
    <div className="flex items-center justify-between mb-5"><h1 className="text-2xl font-semibold">My Tasks</h1><Link href="/tasks/new" className="btn">New task</Link></div>
    <Filters sp={sp} action="/tasks" />
    <TaskList tasks={tasks} empty="No tasks match. Add one to get started." />
  </>);
}
