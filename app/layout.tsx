import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thesis Guideline Administration",
  description: "A governed library for university thesis-formatting guideline sources, versions, reviews, and publication decisions.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="stylesheet" href="/admin/styles.css" /></head><body>{children}</body></html>;
}
