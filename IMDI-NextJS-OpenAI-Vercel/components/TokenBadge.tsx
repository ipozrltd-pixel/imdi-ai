import { cn, tokenTone } from "@/lib/utils";

export function TokenBadge({
  tokens,
  compact = false,
}: {
  tokens: number;
  compact?: boolean;
}) {
  const tone = tokenTone(tokens);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2 py-1 text-[10px] font-bold tabular-nums transition-colors",
        tone === "normal" &&
          "border-white/8 bg-white/7 text-zinc-300 dark:border-white/10",
        tone === "warning" &&
          "border-amber-400/20 bg-amber-400/12 text-amber-300",
        tone === "danger" &&
          "border-red-400/20 bg-red-400/12 text-red-300",
      )}
    >
      {tokens.toLocaleString("tr-TR")}
      {!compact && " token"}
    </span>
  );
}
