"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Icons } from "./Icons";
import { Logo } from "./Logo";
import { NewChatButton } from "./NewChatButton";
import { TokenBadge } from "./TokenBadge";

const menuItems = [
  { label: "Arama", icon: Icons.search },
  { label: "Agentler", icon: Icons.agent },
  { label: "Shopify", icon: Icons.shop },
  { label: "Terminal", icon: Icons.terminal },
  { label: "Hafıza", icon: Icons.brain },
  { label: "Projeler", icon: Icons.folder },
  { label: "Dosyalar", icon: Icons.file },
  { label: "Ayarlar", icon: Icons.settings },
];

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const {
    user,
    chats,
    activeChatId,
    setActiveChatId,
    createChat,
    deleteChat,
    renameChat,
    logout,
    notify,
  } = useApp();
  const [menuChatId, setMenuChatId] = useState<string | null>(null);

  const handleNewChat = () => {
    createChat();
    router.push("/chat");
    onClose();
  };

  const handleRename = (id: string, currentTitle: string) => {
    const nextTitle = window.prompt("Sohbet adı", currentTitle);
    if (nextTitle) renameChat(id, nextTitle);
    setMenuChatId(null);
  };

  const handleMenuItem = (label: string) => {
    notify(`${label} motoru sonraki geliştirme aşamasında etkinleştirilecek.`, "info");
  };

  return (
    <>
      {open && (
        <button
          aria-label="Menüyü kapat"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[300px] flex-col border-r border-white/7 bg-[#111113] text-white shadow-2xl transition-transform duration-300 lg:static lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 pb-4 pt-4">
          <div>
            <div className="mb-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <Logo />
          </div>
          <button
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full text-zinc-500 hover:bg-white/8 hover:text-white lg:hidden"
          >
            <Icons.close className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4">
          <NewChatButton onClick={handleNewChat} />
          <nav className="mt-3 space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => handleMenuItem(item.label)}
                  className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-[13px] font-medium text-zinc-400 transition hover:bg-white/7 hover:text-white"
                >
                  <Icon className="h-[17px] w-[17px]" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-5 min-h-0 flex-1 px-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-[11px] font-semibold text-zinc-500">Sohbetler</span>
            <span className="text-[10px] text-zinc-600">{chats.length}</span>
          </div>
          <div className="scrollbar-hidden h-full space-y-1 overflow-y-auto pb-4">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={cn(
                  "group relative flex min-h-11 items-center gap-2 rounded-xl px-3 transition",
                  activeChatId === chat.id
                    ? "bg-[#3a3a3c] text-white"
                    : "text-zinc-400 hover:bg-white/6 hover:text-zinc-200",
                )}
              >
                <button
                  onClick={() => {
                    setActiveChatId(chat.id);
                    router.push("/chat");
                    onClose();
                  }}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <Icons.message className="h-4 w-4 shrink-0 opacity-70" />
                  <span className="truncate text-[12px] font-medium">{chat.title}</span>
                </button>
                <TokenBadge tokens={chat.remainingTokens} compact />
                <button
                  aria-label="Sohbet seçenekleri"
                  onClick={() =>
                    setMenuChatId(menuChatId === chat.id ? null : chat.id)
                  }
                  className="hidden h-7 w-7 shrink-0 place-items-center rounded-md text-zinc-400 hover:bg-white/10 group-hover:grid"
                >
                  <Icons.more className="h-4 w-4" />
                </button>
                {menuChatId === chat.id && (
                  <div className="absolute right-2 top-10 z-20 w-36 rounded-xl border border-white/10 bg-[#29292c] p-1.5 shadow-2xl">
                    <button
                      onClick={() => handleRename(chat.id, chat.title)}
                      className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-[11px] hover:bg-white/8"
                    >
                      <Icons.edit className="h-3.5 w-3.5" />
                      Yeniden adlandır
                    </button>
                    <button
                      onClick={() => {
                        deleteChat(chat.id);
                        setMenuChatId(null);
                      }}
                      className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-[11px] text-red-400 hover:bg-red-500/10"
                    >
                      <Icons.trash className="h-3.5 w-3.5" />
                      Sil
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/7 p-3">
          <Link
            href="/pricing"
            className="mb-2 flex h-11 items-center gap-3 rounded-xl px-3 text-zinc-300 transition hover:bg-white/7"
          >
            <Icons.package className="h-4 w-4" />
            <span className="flex-1 text-[12px] font-semibold">Token paketleri</span>
            <Icons.chevron className="h-3.5 w-3.5 text-zinc-600" />
          </Link>
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-zinc-600 to-zinc-800 text-xs font-bold">
              {user?.name.charAt(0) ?? "K"}
            </div>
            <div className="min-w-0 flex-1">
              <strong className="block truncate text-[11px]">{user?.name}</strong>
              <span className="block truncate text-[9px] text-zinc-500">{user?.email}</span>
            </div>
            <button
              aria-label="Çıkış yap"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="grid h-8 w-8 place-items-center rounded-lg text-zinc-500 hover:bg-white/8 hover:text-white"
            >
              <Icons.logout className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
