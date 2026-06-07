"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const router = useRouter();
  const { user, hydrated } = useApp();

  useEffect(() => {
    if (hydrated) router.replace(user ? "/chat" : "/login");
  }, [hydrated, router, user]);

  return (
    <main className="grid min-h-screen place-items-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-black/10 border-t-blue-500" />
    </main>
  );
}
