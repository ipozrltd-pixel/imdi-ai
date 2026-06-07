"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Header } from "@/components/Header";
import { PricingCard } from "@/components/PricingCard";
import { Sidebar } from "@/components/Sidebar";
import { ToastContainer } from "@/components/ToastContainer";

const packages = [
  {
    name: "Başlangıç",
    tokens: 1_000,
    price: "₺99",
    description: "İMDİ'yi keşfetmek ve günlük kısa görevler için.",
  },
  {
    name: "Pro",
    tokens: 10_000,
    price: "₺499",
    description: "Düzenli kullanım, kodlama ve uzun proje konuşmaları için.",
    featured: true,
  },
  {
    name: "Business",
    tokens: 100_000,
    price: "₺2.499",
    description: "Ekipler, işletmeler ve yüksek hacimli kullanım için.",
  },
  {
    name: "Enterprise",
    tokens: null,
    price: "Özel",
    description: "Kurumsal güvenlik, özel limitler ve ekip yönetimi için.",
  },
];

export default function PricingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex min-w-0 flex-1 flex-col">
          <Header title="Token paketleri" onMenu={() => setSidebarOpen(true)} />
          <div className="scrollbar-hidden flex-1 overflow-y-auto px-5 py-12 sm:px-8">
            <div className="mx-auto max-w-6xl">
              <span className="text-[11px] font-bold tracking-[0.1em] text-indigo-500">
                PAKETLER
              </span>
              <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-[-0.055em] sm:text-5xl">
                İhtiyacın kadar kullan.
              </h1>
              <p className="mt-4 max-w-xl text-[14px] leading-6 text-[var(--muted)]">
                Token bakiyen hesabında tutulur. Paket satın alındığında mevcut bakiyene eklenir.
              </p>
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {packages.map((item) => (
                  <PricingCard key={item.name} {...item} />
                ))}
              </div>
            </div>
          </div>
        </main>
        <ToastContainer />
      </div>
    </AuthGuard>
  );
}
