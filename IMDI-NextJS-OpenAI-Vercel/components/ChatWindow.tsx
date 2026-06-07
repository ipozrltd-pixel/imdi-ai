"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { Chat } from "@/types";
import { useApp } from "@/context/AppContext";
import { Icons } from "./Icons";
import { MessageBubble } from "./MessageBubble";

export function ChatWindow({ chat }: { chat: Chat | null }) {
  const { user, sendMessage, createChat } = useApp();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages.length, loading]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const content = value.trim();
    if (!content || loading) return;
    let chatId = chat?.id;
    if (!chatId) chatId = createChat();
    if (!chatId) return;

    setValue("");
    setLoading(true);
    try {
      await sendMessage(chatId, content);
    } finally {
      setLoading(false);
    }
  };

  const hasMessages = Boolean(chat?.messages.length);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="scrollbar-hidden flex-1 overflow-y-auto">
        {!hasMessages ? (
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center px-6 pb-24 text-center">
            <div className="mb-7 grid h-20 w-20 place-items-center rounded-[25px] bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-500 text-4xl font-black text-white shadow-2xl shadow-indigo-500/25">
              İ
            </div>
            <span className="mb-3 text-[11px] font-bold tracking-[0.08em] text-indigo-500">
              İMDİ
            </span>
            <h2 className="text-4xl font-extrabold tracking-[-0.055em] sm:text-5xl">
              Yeni bir sohbete başla.
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-6 text-[var(--muted)]">
              {user?.name}, bir fikir anlat, kod sor veya tamamlamak istediğin işi yaz.
            </p>
            <div className="mt-8 grid w-full gap-2 sm:grid-cols-3">
              {[
                "Bir uygulama planla",
                "İş fikrimi geliştir",
                "Kodumu incele",
              ].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setValue(prompt)}
                  className="rounded-2xl border border-black/7 bg-white/65 px-4 py-4 text-left text-[12px] font-semibold shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/6 dark:hover:bg-white/10"
                >
                  {prompt}
                  <span className="mt-3 block text-right text-[var(--muted)]">↗</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-3xl space-y-5 px-4 pb-36 pt-8 sm:px-6">
            {chat?.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-black/6 bg-white/70 px-4 py-4 dark:border-white/10 dark:bg-white/8">
                  {[0, 1, 2].map((item) => (
                    <span
                      key={item}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)]"
                      style={{ animationDelay: `${item * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/95 to-transparent px-3 pb-4 pt-10 sm:px-6">
        <form
          onSubmit={submit}
          className="glass pointer-events-auto mx-auto flex w-full max-w-3xl items-end gap-2 rounded-[24px] p-2 pl-4"
        >
          <textarea
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            rows={1}
            disabled={(user?.totalTokens ?? 0) <= 0 || loading}
            placeholder={
              (user?.totalTokens ?? 0) <= 0
                ? "Token hakkınız bitti."
                : "İMDİ'ye bir şey söyle..."
            }
            className="max-h-40 min-h-11 flex-1 resize-none bg-transparent py-3 text-[14px] font-medium outline-none placeholder:text-[var(--muted)] disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!value.trim() || loading || (user?.totalTokens ?? 0) <= 0}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1d1d1f] text-white shadow-md transition hover:scale-105 disabled:scale-100 disabled:opacity-25 dark:bg-white dark:text-black"
          >
            <Icons.send className="h-[18px] w-[18px]" />
          </button>
        </form>
        <p className="pointer-events-auto mt-2 text-center text-[9px] text-[var(--muted)]">
          İMDİ hata yapabilir. Önemli bilgileri doğrula.
        </p>
      </div>
    </div>
  );
}
