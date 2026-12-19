"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { authSchema } from "@/lib/validation";
console.log("SUPABASE ENV:", process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.slice(0, 12));

type State = { error?: string } | undefined;

export async function login(_: State, fd: FormData): Promise<State> {
  const p = authSchema.omit({ name: true }).safeParse(Object.fromEntries(fd.entries()));
  if (!p.success) return { error: p.error.issues[0].message };
  const sb = await createClient();
  const { error } = await sb.auth.signInWithPassword(p.data);
  if (error) return { error: "Incorrect email or password." };
  redirect("/dashboard");
}
export async function register(_: State, fd: FormData): Promise<State> {
  const p = authSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!p.success) return { error: p.error.issues[0].message };
  const sb = await createClient();
  const { data, error } = await sb.auth.signUp({ email: p.data.email, password: p.data.password, options: { data: { name: p.data.name } } });
  if (error) return { error: error.message };
  if (!data.session) return { error: "Check your email to confirm your account, then sign in." };
  redirect("/dashboard");
}
export async function logout() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect("/login");
}
