"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { ToastContainer } from "./ToastContainer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        {typeof children === "function" ? children : children}
      </div>
      <ToastContainer />
      <button
        data-mobile-menu-trigger
        onClick={() => setSidebarOpen(true)}
        className="hidden"
        aria-hidden="true"
      />
    </div>
  );
}
