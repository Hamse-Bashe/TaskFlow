import { requireUser } from "@/lib/auth";
import { getTasks, type Params } from "@/lib/queries";
import { Filters, TaskList } from "@/components/task-list";

export default async function Page({ searchParams }: { searchParams: Promise<Params> }) {
  const user = await requireUser(); const sp = await searchParams;
  const tasks = await getTasks(user.id, "completed", sp);
  return (<>
    <h1 className="text-2xl font-semibold mb-5">Completed</h1>
    <Filters sp={sp} action="/completed" />
    <TaskList tasks={tasks} empty="Finished tasks will show up here." />
  </>);
}
