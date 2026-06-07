"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { mockChats } from "@/lib/mock-data";
import { createId, nameFromEmail } from "@/lib/utils";
import type { AssistantMode, Chat, Message, Toast, User } from "@/types";

interface AppContextValue {
  user: User | null;
  chats: Chat[];
  activeChatId: string | null;
  hydrated: boolean;
  toasts: Toast[];
  assistantMode: AssistantMode;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  setActiveChatId: (id: string) => void;
  createChat: () => string;
  deleteChat: (id: string) => void;
  renameChat: (id: string, title: string) => void;
  sendMessage: (chatId: string, content: string) => Promise<void>;
  buyPackage: (tokens: number, packageName: string) => void;
  dismissToast: (id: string) => void;
  notify: (message: string, type?: Toast["type"]) => void;
  setAssistantMode: (mode: AssistantMode) => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = "imdi-next-state";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatIdState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [assistantMode, setAssistantMode] = useState<AssistantMode>("Normal");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const state = JSON.parse(saved);
        setUser(state.user ?? null);
        setChats(state.chats ?? []);
        setActiveChatIdState(state.activeChatId ?? null);
        setAssistantMode(state.assistantMode ?? "Normal");
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user, chats, activeChatId, assistantMode }),
    );
  }, [activeChatId, assistantMode, chats, hydrated, user]);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, type: Toast["type"] = "info") => {
      const id = createId("toast");
      setToasts((current) => [...current, { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast],
  );

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    if (!email.includes("@") || password.length < 4) {
      throw new Error("E-posta veya şifre geçersiz.");
    }
    const nextUser: User = {
      id: createId("user"),
      name: nameFromEmail(email),
      email,
      totalTokens: 248,
      createdAt: new Date().toISOString(),
    };
    const seededChats = mockChats.map((chat) => ({
      ...chat,
      userId: nextUser.id,
    }));
    setUser(nextUser);
    setChats(seededChats);
    setActiveChatIdState(seededChats[0]?.id ?? null);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    await login("ahmet.google@gmail.com", "google-auth");
  }, [login]);

  const logout = useCallback(() => {
    setUser(null);
    setChats([]);
    setActiveChatIdState(null);
  }, []);

  const createChat = useCallback(() => {
    if (!user) return "";
    const id = createId("chat");
    const now = new Date().toISOString();
    const chat: Chat = {
      id,
      userId: user.id,
      title: "Yeni sohbet",
      remainingTokens: Math.min(100, user.totalTokens),
      createdAt: now,
      updatedAt: now,
      messages: [],
    };
    setChats((current) => [chat, ...current]);
    setActiveChatIdState(id);
    return id;
  }, [user]);

  const deleteChat = useCallback(
    (id: string) => {
      setChats((current) => {
        const next = current.filter((chat) => chat.id !== id);
        if (activeChatId === id) setActiveChatIdState(next[0]?.id ?? null);
        return next;
      });
      notify("Sohbet silindi.", "success");
    },
    [activeChatId, notify],
  );

  const renameChat = useCallback(
    (id: string, title: string) => {
      const cleanTitle = title.trim();
      if (!cleanTitle) return;
      setChats((current) =>
        current.map((chat) =>
          chat.id === id
            ? { ...chat, title: cleanTitle, updatedAt: new Date().toISOString() }
            : chat,
        ),
      );
      notify("Sohbet yeniden adlandırıldı.", "success");
    },
    [notify],
  );

  const sendMessage = useCallback(
    async (chatId: string, content: string) => {
      if (!user) return;
      if (user.totalTokens <= 0) {
        notify(
          "Token hakkınız bitti. Devam etmek için paket satın alın.",
          "error",
        );
        throw new Error("Token hakkınız bitti.");
      }

      const cost = Math.max(1, Math.ceil(content.length / 16));
      const chat = chats.find((item) => item.id === chatId);
      if (!chat || chat.remainingTokens < cost) {
        notify(
          "Bu sohbetin token hakkı yetersiz. Yeni sohbet oluşturun veya paket alın.",
          "error",
        );
        throw new Error("Sohbet token hakkı yetersiz.");
      }

      const now = new Date().toISOString();
      const userMessage: Message = {
        id: createId("message"),
        chatId,
        role: "user",
        content,
        tokenCost: cost,
        createdAt: now,
      };

      setChats((current) =>
        current.map((item) =>
          item.id === chatId
            ? {
                ...item,
                title:
                  item.messages.length === 0
                    ? content.slice(0, 34)
                    : item.title,
                remainingTokens: item.remainingTokens - cost,
                updatedAt: now,
                messages: [...item.messages, userMessage],
              }
            : item,
        ),
      );
      setUser((current) =>
        current
          ? { ...current, totalTokens: Math.max(0, current.totalTokens - cost) }
          : current,
      );

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          name: user.name,
          mode: assistantMode,
          messages: [...chat.messages, userMessage].map((message) => ({
            role: message.role,
            content: message.content,
          })),
        }),
      });
      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        notify(
          errorPayload.error || "Yapay zeka yanıtı oluşturulamadı.",
          "error",
        );
        throw new Error(errorPayload.error || "Yanıt oluşturulamadı.");
      }
      const payload = await response.json();
      const replyCost = payload.tokenCost;
      const assistantMessage: Message = {
        id: createId("message"),
        chatId,
        role: "assistant",
        content: payload.message,
        tokenCost: replyCost,
        createdAt: new Date().toISOString(),
      };

      setChats((current) =>
        current.map((item) =>
          item.id === chatId
            ? {
                ...item,
                remainingTokens: Math.max(0, item.remainingTokens - replyCost),
                updatedAt: new Date().toISOString(),
                messages: [...item.messages, assistantMessage],
              }
            : item,
        ),
      );
      setUser((current) =>
        current
          ? {
              ...current,
              totalTokens: Math.max(0, current.totalTokens - replyCost),
            }
          : current,
      );
    },
    [assistantMode, chats, notify, user],
  );

  const buyPackage = useCallback(
    (tokens: number, packageName: string) => {
      setUser((current) =>
        current
          ? { ...current, totalTokens: current.totalTokens + tokens }
          : current,
      );
      notify(`${packageName} paketi hesabına eklendi.`, "success");
    },
    [notify],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      chats,
      activeChatId,
      hydrated,
      toasts,
      assistantMode,
      login,
      loginWithGoogle,
      logout,
      setActiveChatId: setActiveChatIdState,
      createChat,
      deleteChat,
      renameChat,
      sendMessage,
      buyPackage,
      dismissToast,
      notify,
      setAssistantMode,
    }),
    [
      activeChatId,
      assistantMode,
      buyPackage,
      chats,
      createChat,
      deleteChat,
      dismissToast,
      hydrated,
      login,
      loginWithGoogle,
      logout,
      notify,
      renameChat,
      sendMessage,
      toasts,
      user,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
