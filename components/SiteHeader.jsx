"use client";

import Link from "next/link";

export default function SiteHeader({ compact = false }) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="group">
          <span className="block text-2xl font-semibold leading-tight text-brand-800">
            Mobile Moments
          </span>
          {!compact ? (
            <span className="hidden text-sm text-stone-600 sm:block">
              A little time, just for you
            </span>
          ) : null}
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-stone-700 md:flex">
          <Link href="/#services" className="hover:text-brand-700">
            Services
          </Link>
          <Link href="/practitioners" className="hover:text-brand-700">
            Practitioners
          </Link>
          <Link href="/#how-it-works" className="hover:text-brand-700">
            How it works
          </Link>
        </nav>

        <Link
          href="/#search"
          className="tap-target inline-flex items-center justify-center rounded-full bg-brand-800 px-5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-900"
        >
          Book a visit
        </Link>
      </div>
    </header>
  );
}
