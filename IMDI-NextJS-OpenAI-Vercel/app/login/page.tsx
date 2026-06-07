"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const { user, hydrated, login, loginWithGoogle } = useApp();
  const [email, setEmail] = useState("ahmet@example.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && user) router.replace("/chat");
  }, [hydrated, router, user]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/chat");
    } catch (loginError) {
      setError(
        loginError instanceof Error ? loginError.message : "Giriş yapılamadı.",
      );
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await loginWithGoogle();
      router.push("/chat");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative grid min-h-screen overflow-hidden bg-[#f5f5f7] px-5 py-10 dark:bg-black lg:grid-cols-[1.1fr_.9fr] lg:p-5">
      <section className="relative hidden overflow-hidden rounded-[32px] bg-[#111113] p-12 text-white lg:flex lg:flex-col">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-[90px]" />
        <div className="absolute -bottom-32 left-12 h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
        <div className="relative z-10">
          <Logo />
        </div>
        <div className="relative z-10 mt-auto max-w-xl">
          <span className="text-[11px] font-bold tracking-[0.14em] text-indigo-300">
            PREMIUM AI WORKSPACE
          </span>
          <h1 className="mt-5 text-6xl font-extrabold leading-[0.95] tracking-[-0.065em]">
            Düşün.
            <br />
            Konuş.
            <br />
            Gerçekleştir.
          </h1>
          <p className="mt-7 max-w-md text-[15px] leading-7 text-zinc-400">
            Kod, fikir ve projeler için sade, hızlı ve kişisel yapay zeka çalışma alanı.
          </p>
        </div>
        <p className="relative z-10 mt-16 text-[10px] text-zinc-600">
          İMDİ © 2026
        </p>
      </section>

      <section className="flex items-center justify-center px-0 sm:px-8">
        <div className="w-full max-w-[420px]">
          <div className="mb-10 lg:hidden">
            <div className="[&_span]:!text-[var(--foreground)]">
              <Logo />
            </div>
          </div>
          <span className="text-[11px] font-bold tracking-[0.09em] text-indigo-500">
            HOŞ GELDİN
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.055em]">
            İMDİ&apos;ye giriş yap.
          </h2>
          <p className="mt-3 text-[13px] text-[var(--muted)]">
            Sohbetlerine ve token bakiyene kaldığın yerden devam et.
          </p>

          <button
            onClick={googleLogin}
            disabled={loading}
            className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-black/8 bg-white text-[13px] font-bold shadow-sm transition hover:shadow-md disabled:opacity-50 dark:border-white/10 dark:bg-white/8"
          >
            <span className="text-lg font-bold text-[#4285f4]">G</span>
            Google ile devam et
          </button>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-black/8 dark:bg-white/10" />
            <span className="text-[10px] text-[var(--muted)]">veya</span>
            <div className="h-px flex-1 bg-black/8 dark:bg-white/10" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-[11px] font-bold">E-posta</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12 w-full rounded-2xl border border-black/8 bg-white/75 px-4 text-[13px] font-medium outline-none transition focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/8 dark:border-white/10 dark:bg-white/7"
                placeholder="email@ornek.com"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-[11px] font-bold">Şifre</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-12 w-full rounded-2xl border border-black/8 bg-white/75 px-4 text-[13px] font-medium outline-none transition focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/8 dark:border-white/10 dark:bg-white/7"
                placeholder="••••••••"
                required
              />
            </label>
            {error && (
              <p className="rounded-xl bg-red-500/10 px-3 py-2 text-[11px] font-semibold text-red-500">
                {error}
              </p>
            )}
            <button
              disabled={loading}
              className="h-12 w-full rounded-2xl bg-[#1d1d1f] text-[13px] font-bold text-white shadow-lg transition hover:scale-[1.01] disabled:opacity-50 dark:bg-white dark:text-black"
            >
              {loading ? "Giriş yapılıyor..." : "Giriş yap"}
            </button>
          </form>
          <p className="mt-6 text-center text-[10px] leading-5 text-[var(--muted)]">
            Devam ederek kullanım koşullarını ve gizlilik politikasını kabul edersin.
          </p>
        </div>
      </section>
    </main>
  );
}
