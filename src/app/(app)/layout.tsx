import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { logout } from "@/actions/auth";

const nav = [["/dashboard","Dashboard"],["/tasks","My Tasks"],["/today","Today"],["/upcoming","Upcoming"],["/completed","Completed"],["/settings","Settings"]];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <div className="min-h-screen md:flex">
      <aside className="md:w-56 md:min-h-screen border-b md:border-b-0 md:border-r p-4 flex md:flex-col gap-1 overflow-x-auto" style={{ borderColor: "var(--line)", background: "var(--surface)" }}>
        <span className="hidden md:block mb-4 text-lg font-semibold" style={{ color: "var(--accent)" }}>TaskFlow</span>
        {nav.map(([href, name]) => (
          <Link key={href} href={href} className="rounded-xl px-3 py-2 text-sm whitespace-nowrap hover:bg-black/5 dark:hover:bg-white/10">{name}</Link>
        ))}
        <form action={logout} className="md:mt-auto"><button className="rounded-xl px-3 py-2 text-sm muted">Logout</button></form>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-5xl">{children}</main>
    </div>
  );
}
