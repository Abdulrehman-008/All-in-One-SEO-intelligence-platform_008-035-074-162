"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = { name: string; email: string };

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const read = () => {
      try { setUser(JSON.parse(localStorage.getItem("user") || "null")); } catch { setUser(null); }
    };
    read();
    window.addEventListener("auth", read);
    return () => window.removeEventListener("auth", read);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth"));
    router.push("/login");
  };
  const link = (href: string, label: string) => (
    <Link href={href} className={path === href ? "nav-link active" : "nav-link"}>{label}</Link>
  );

  return (
    <header className="nav">
      <Link href="/" className="brand"><span className="dot" />Rankwise</Link>
      <nav className="nav-links">
        {link("/", "Home")}
        {link("/dashboard", "Dashboard")}
        {user ? (
          <>
            <span className="who">{user.name}</span>
            <button className="btn ghost" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            {link("/login", "Log in")}
            <Link href="/register" className="btn primary">Create account</Link>
          </>
        )}
      </nav>
    </header>
  );
}
