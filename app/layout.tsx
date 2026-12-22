import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Computer Engineering student and builder based in Kathmandu, Nepal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-ink antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:py-24">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-2 px-6 py-6 font-mono text-xs text-muted">
            <span>© 2026 {site.name}</span>
            <span>Kathmandu, Nepal</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
