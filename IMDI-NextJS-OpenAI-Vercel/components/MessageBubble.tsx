import type { Message } from "@/types";
import { cn } from "@/lib/utils";

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <article
      className={cn(
        "flex animate-fade-up",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-[20px] px-4 py-3 shadow-sm sm:max-w-[72%]",
          isUser
            ? "rounded-br-md bg-[#1d1d1f] text-white dark:bg-[#f5f5f7] dark:text-black"
            : "rounded-bl-md border border-black/6 bg-white/72 text-[var(--foreground)] backdrop-blur-xl dark:border-white/10 dark:bg-white/8",
        )}
      >
        <p className="whitespace-pre-wrap text-[14px] font-medium leading-6">
          {message.content}
        </p>
        <div
          className={cn(
            "mt-2 flex items-center gap-2 text-[9px]",
            isUser ? "text-white/45 dark:text-black/45" : "text-[var(--muted)]",
          )}
        >
          <span>
            {new Date(message.createdAt).toLocaleTimeString("tr-TR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
          <span>•</span>
          <span>{message.tokenCost} token</span>
        </div>
      </div>
    </article>
  );
}
