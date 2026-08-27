"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/explore", label: "جست‌وجوی شف" },
  { href: "/how-it-works", label: "چطور کار می‌کند" },
  { href: "/join", label: "همکاری به‌عنوان شف" },
  { href: "/blog", label: "مجله" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-lg text-white">
            🍲
          </span>
          <span className="text-lg font-extrabold text-ink-900">شف خانه</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-900/80 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-600">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-brand-50"
          >
            ورود
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
          >
            ثبت‌نام
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-ink-900 md:hidden"
          aria-label="باز کردن منو"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-100 px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-1 pt-2 text-sm font-medium text-ink-900/80">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 hover:bg-brand-50"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link
                href="/login"
                className="flex-1 rounded-full border border-brand-200 px-4 py-2 text-center font-semibold"
                onClick={() => setOpen(false)}
              >
                ورود
              </Link>
              <Link
                href="/register"
                className="flex-1 rounded-full bg-brand-500 px-4 py-2 text-center font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                ثبت‌نام
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
