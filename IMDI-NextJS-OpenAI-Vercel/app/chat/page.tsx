"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { ChatWindow } from "@/components/ChatWindow";
import { Header } from "@/components/Header";
import { useApp } from "@/context/AppContext";
import { Sidebar } from "@/components/Sidebar";
import { ToastContainer } from "@/components/ToastContainer";

export default function ChatPage() {
  const { chats, activeChatId } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chat = chats.find((item) => item.id === activeChatId) ?? null;

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex min-w-0 flex-1 flex-col">
          <Header
            title={chat?.title ?? "Yeni sohbet"}
            onMenu={() => setSidebarOpen(true)}
          />
          <ChatWindow chat={chat} />
        </main>
        <ToastContainer />
      </div>
    </AuthGuard>
  );
}
