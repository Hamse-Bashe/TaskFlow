import { requireUser } from "@/lib/auth";
export default async function Page() {
  const u = await requireUser();
  return (<><h1 className="text-2xl font-semibold mb-5">Settings</h1>
    <div className="card max-w-md text-sm space-y-1"><p><span className="muted">Name: </span>{u.name ?? "—"}</p><p><span className="muted">Email: </span>{u.email}</p></div></>);
}
