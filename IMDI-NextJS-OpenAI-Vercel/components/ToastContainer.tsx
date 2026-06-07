"use client";

import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Icons } from "./Icons";

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="fixed right-4 top-4 z-[100] flex w-[min(360px,calc(100%-32px))] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "glass animate-fade-up flex items-start gap-3 rounded-2xl px-4 py-3 text-[12px] font-semibold",
            toast.type === "error" && "border-red-400/25",
            toast.type === "success" && "border-emerald-400/25",
          )}
        >
          <span
            className={cn(
              "mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500",
              toast.type === "error" && "bg-red-500",
              toast.type === "success" && "bg-emerald-500",
            )}
          />
          <span className="flex-1 leading-5">{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)}>
            <Icons.close className="h-4 w-4 text-[var(--muted)]" />
          </button>
        </div>
      ))}
    </div>
  );
}
