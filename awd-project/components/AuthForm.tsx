"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSavedState } from "@/hooks/useSavedState";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const reg = mode === "register";
  // Name and email are kept when the person goes back to this page; the password never is.
  const [form, setForm] = useSavedState(`auth:${mode}`, { name: "", email: "" });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setBusy(true);
    const r = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, password }) });
    const d = await r.json(); setBusy(false);
    if (!r.ok) return setError(d.error || "Something went wrong.");
    if (reg) { router.push("/login"); return; }
    localStorage.setItem("user", JSON.stringify(d));
    window.dispatchEvent(new Event("auth"));
    router.push("/dashboard");
  };

  return (
    <main className="auth">
      <aside className="auth-side">
        <h1>{reg ? "Grow your search visibility." : "Welcome back."}</h1>
        <p>{reg ? "Create an account to research keywords, audit your site, and plan content from one SEO workspace." : "Log in to continue your SEO research and site optimization workflow."}</p>
      </aside>
      <form className="auth-card" onSubmit={submit}>
        <h2>{reg ? "Create account" : "Log in"}</h2>
        {reg && <label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>}
        <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="toast bad">{error}</p>}
        <button className="btn primary wide" disabled={busy}>{busy ? "Please wait…" : reg ? "Create account" : "Log in"}</button>
        <p className="alt">{reg ? "Already have an account?" : "New here?"} <Link href={reg ? "/login" : "/register"}>{reg ? "Log in" : "Create an account"}</Link></p>
      </form>
    </main>
  );
}
