import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tellus OS — Agent Demo",
  description: "AI agent orchestration demo for enterprise workflows",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
