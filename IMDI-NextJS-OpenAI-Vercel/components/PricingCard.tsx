"use client";

import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export function PricingCard({
  name,
  tokens,
  price,
  description,
  featured = false,
}: {
  name: string;
  tokens: number | null;
  price: string;
  description: string;
  featured?: boolean;
}) {
  const { buyPackage, notify } = useApp();
  return (
    <article
      className={cn(
        "relative flex min-h-[390px] flex-col overflow-hidden rounded-[28px] border bg-white/70 p-6 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl dark:bg-white/7",
        featured
          ? "border-indigo-500/40 shadow-xl shadow-indigo-500/10"
          : "border-black/7 dark:border-white/10",
      )}
    >
      {featured && (
        <span className="absolute right-5 top-5 rounded-full bg-indigo-500 px-3 py-1 text-[9px] font-bold text-white">
          EN POPÜLER
        </span>
      )}
      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-indigo-500">
        {name}
      </span>
      <h3 className="mt-5 text-4xl font-extrabold tracking-[-0.05em]">{price}</h3>
      <p className="mt-3 text-[13px] leading-5 text-[var(--muted)]">{description}</p>
      <div className="my-7 h-px bg-black/7 dark:bg-white/10" />
      <strong className="text-2xl font-extrabold tracking-[-0.04em]">
        {tokens === null ? "Sınırsız" : `${tokens.toLocaleString("tr-TR")} token`}
      </strong>
      <ul className="mt-5 space-y-3 text-[12px] text-[var(--muted)]">
        <li>✓ Tüm sohbet özellikleri</li>
        <li>✓ Sohbet bazlı kullanım takibi</li>
        <li>✓ Web ve mobil erişim</li>
      </ul>
      <button
        onClick={() => {
          if (tokens === null) {
            notify("Enterprise ekibi sizinle iletişime geçecek.", "success");
            return;
          }
          buyPackage(tokens, name);
        }}
        className={cn(
          "mt-auto h-12 rounded-2xl text-[13px] font-bold transition hover:scale-[1.01]",
          featured
            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
            : "bg-[#1d1d1f] text-white dark:bg-white dark:text-black",
        )}
      >
        Paketi seç
      </button>
    </article>
  );
}
