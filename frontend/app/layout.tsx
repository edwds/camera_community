import type { Metadata } from "next";
import "./globals.css";
import { TopNav } from "@/components/layout/top-nav";

export const metadata: Metadata = {
  title: "Camera Community",
  description: "Gear-first photo and camera community"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <TopNav />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
