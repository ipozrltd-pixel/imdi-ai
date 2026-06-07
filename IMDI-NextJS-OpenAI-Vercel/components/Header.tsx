"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Icons } from "./Icons";
import { TokenBadge } from "./TokenBadge";
import type { AssistantMode } from "@/types";

const modes: AssistantMode[] = [
  "Normal",
  "Profesyonel",
  "Teknik",
  "Akademik",
  "Öğretmen",
  "Mentor",
  "Satış Uzmanı",
  "Shopify Uzmanı",
  "Yazılım Mühendisi",
];

export function Header({
  title,
  onMenu,
}: {
  title: string;
  onMenu: () => void;
}) {
  const { user, assistantMode, setAssistantMode } = useApp();
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-black/7 bg-white/55 px-4 backdrop-blur-2xl dark:border-white/10 dark:bg-black/35 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenu}
          className="grid h-10 w-10 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/8 lg:hidden"
        >
          <Icons.menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-[13px] font-bold tracking-[-0.02em]">{title}</h1>
          <p className="text-[10px] text-[var(--muted)]">İMDİ çalışma alanı</p>
        </div>
        <select
          aria-label="Konuşma modu"
          value={assistantMode}
          onChange={(event) =>
            setAssistantMode(event.target.value as AssistantMode)
          }
          className="hidden h-8 rounded-full border border-black/7 bg-white/65 px-3 text-[10px] font-semibold outline-none dark:border-white/10 dark:bg-white/7 sm:block"
        >
          {modes.map((mode) => (
            <option key={mode}>{mode}</option>
          ))}
        </select>
      </div>
      <Link
        href="/pricing"
        className="flex items-center gap-2 rounded-full border border-black/7 bg-white/70 py-1.5 pl-3 pr-1.5 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/7"
      >
        <span className="hidden text-[10px] font-semibold text-[var(--muted)] sm:inline">
          Toplam
        </span>
        <TokenBadge tokens={user?.totalTokens ?? 0} />
      </Link>
    </header>
  );
}
