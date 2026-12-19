"use client";
import { useActionState } from "react";
import Link from "next/link";
import { login, register } from "@/actions/auth";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [state, action, pending] = useActionState(mode === "login" ? login : register, undefined);
  const isLogin = mode === "login";
  return (
    <main className="min-h-screen grid place-items-center p-4">
      <form action={action} className="card w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold">{isLogin ? "Sign in to TaskFlow" : "Create your account"}</h1>
        {!isLogin && <input name="name" placeholder="Name" className="input" required />}
        <input name="email" type="email" placeholder="Email" className="input" required />
        <input name="password" type="password" placeholder="Password" className="input" required minLength={8} />
        {state?.error && <p role="alert" className="text-sm text-red-500">{state.error}</p>}
        <button className="btn w-full" disabled={pending}>{pending ? "Please wait…" : isLogin ? "Sign in" : "Create account"}</button>
        <p className="text-sm muted">{isLogin ? "New here? " : "Already registered? "}
          <Link className="underline" href={isLogin ? "/register" : "/login"}>{isLogin ? "Create an account" : "Sign in"}</Link></p>
      </form>
    </main>
  );
}
