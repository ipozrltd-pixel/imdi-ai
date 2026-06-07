export type MessageRole = "user" | "assistant";

export interface User {
  id: string;
  name: string;
  email: string;
  totalTokens: number;
  createdAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  role: MessageRole;
  content: string;
  tokenCost: number;
  createdAt: string;
}

export interface Chat {
  id: string;
  userId: string;
  title: string;
  remainingTokens: number;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

export interface Toast {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export type AssistantMode =
  | "Normal"
  | "Profesyonel"
  | "Teknik"
  | "Akademik"
  | "Öğretmen"
  | "Mentor"
  | "Satış Uzmanı"
  | "Shopify Uzmanı"
  | "Yazılım Mühendisi";
