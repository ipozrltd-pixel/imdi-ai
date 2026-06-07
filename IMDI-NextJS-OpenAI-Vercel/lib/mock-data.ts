import type { Chat, User } from "@/types";

export const mockUser: User = {
  id: "user-1",
  name: "Ahmet",
  email: "ahmet@example.com",
  totalTokens: 248,
  createdAt: new Date().toISOString(),
};

export const mockChats: Chat[] = [
  {
    id: "chat-shopify",
    userId: "user-1",
    title: "Shopify mağazayı düzenle",
    remainingTokens: 91,
    createdAt: new Date(Date.now() - 86_400_000).toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: "m1",
        chatId: "chat-shopify",
        role: "user",
        content: "Shopify mağazamı daha premium göstermek istiyorum.",
        tokenCost: 8,
        createdAt: new Date(Date.now() - 300_000).toISOString(),
      },
      {
        id: "m2",
        chatId: "chat-shopify",
        role: "assistant",
        content:
          "Ana sayfa hiyerarşisini sadeleştirelim. Önce güçlü bir hero alanı, ardından güven unsurları ve öne çıkan ürünleri düzenleyelim.",
        tokenCost: 16,
        createdAt: new Date(Date.now() - 250_000).toISOString(),
      },
    ],
  },
  {
    id: "chat-general",
    userId: "user-1",
    title: "Chat",
    remainingTokens: 82,
    createdAt: new Date(Date.now() - 172_800_000).toISOString(),
    updatedAt: new Date(Date.now() - 86_400_000).toISOString(),
    messages: [],
  },
];
