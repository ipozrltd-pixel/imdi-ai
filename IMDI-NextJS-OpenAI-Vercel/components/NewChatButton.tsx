"use client";

import { Icons } from "./Icons";

export function NewChatButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white text-[13px] font-bold text-zinc-950 shadow-lg shadow-black/20 transition hover:scale-[1.01] hover:bg-zinc-100 active:scale-[0.99]"
    >
      <Icons.plus className="h-4 w-4" />
      Yeni sohbet
    </button>
  );
}
