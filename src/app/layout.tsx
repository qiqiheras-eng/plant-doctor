import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plant Doctor — Detect Pests & Plant Diseases",
  description:
    "Upload a photo of a leaf or fruit and get likely pests / diseases plus organic and chemical treatment suggestions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="border-b border-[var(--border)] bg-[var(--card)]/70 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="text-2xl" aria-hidden>
                🌱
              </span>
              <span>Plant Doctor</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                Diagnose
              </Link>
              <Link
                href="/history"
                className="px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                History
              </Link>
              <Link
                href="/about"
                className="px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                About
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-[var(--muted)]">
          🌱 Plant Doctor · Indicative results only — not a substitute for expert agronomy advice.
        </footer>
      </body>
    </html>
  );
}
