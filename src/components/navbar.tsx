"use client";

import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "#atlas", label: "Atlas" },
  { href: "#workflow", label: "Workflows" },
  { href: "#signals", label: "Signals" },
  { href: "#resources", label: "Resources" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b border-white/5 bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="rounded-lg bg-brand/20 px-2 py-1 text-brand-light">Atlas</span>
          <span>ChatPT</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-6 text-sm font-medium sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-zinc-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <button
          type="button"
          className="ml-auto inline-flex items-center justify-center rounded-md border border-white/10 p-2 text-zinc-200 sm:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 bg-zinc-900/90 px-6 py-4 sm:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-zinc-300 transition hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}
