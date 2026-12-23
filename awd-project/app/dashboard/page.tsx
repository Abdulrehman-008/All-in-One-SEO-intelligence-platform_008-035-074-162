"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SeoDashboard from "@/components/SeoDashboard";

export default function Dashboard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("user")) {
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) return null;
  return <SeoDashboard />;
}
