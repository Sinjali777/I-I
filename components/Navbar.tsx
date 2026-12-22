"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/data";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/" onClick={() => setOpen(false)} className="font-semibold tracking-tight transition-opacity duration-200 hover:opacity-60">
          {site.name}
        </Link>
        <button type="button" data-menu-button className="font-mono text-xs uppercase sm:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" aria-label="Main" className={`${open ? "block" : "hidden"} absolute inset-x-0 top-16 border-b border-line bg-bg px-6 py-3 sm:static sm:block sm:border-0 sm:bg-transparent sm:p-0`}>
          <ul className="flex flex-col sm:flex-row sm:gap-6">
            {tabs.map((tab) => {
              const active = pathname === tab.href;
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`inline-block border-b-2 py-2 text-sm transition-colors duration-200 sm:py-5 ${active ? "border-accent font-medium text-ink" : "border-transparent text-muted hover:text-ink"}`}
                  >
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
