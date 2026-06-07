import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "İMDİ",
  description: "Premium yapay zeka çalışma alanı",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
