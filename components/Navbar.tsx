'use client';

import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/config/site';
import { SearchBar } from './SearchBar';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative bg-paper paper grain z-50 border-b border-ink-3/30">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">

        {/* Top Vol line */}
        <div className="pt-4 flex items-center gap-3 text-ink-3">
          <span className="text-[10px]">✻</span>
          <div className="rule-thin flex-1"></div>
          <span className="font-fell-sc text-[8px] sm:text-[9px] tracking-ultra uppercase text-center">
            Vol. I · Bombay · MMXXVI
          </span>
          <div className="rule-thin flex-1"></div>
          <span className="text-[10px]">✻</span>
        </div>

        {/* Logo row with mobile menu button */}
        <div className="flex items-center justify-between lg:justify-center h-20 lg:h-28 relative">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            suppressHydrationWarning
            className="lg:hidden text-ink-2 hover:text-oxblood transition-colors p-2 -ml-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            )}
          </button>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center">
            <h1 className="font-fell text-3xl sm:text-4xl lg:text-6xl ink-bleed tracking-[0.02em]">
              Purano <em className="italic text-oxblood">Pitaro</em>
            </h1>
            <p className="mt-1.5 lg:mt-2 font-cinzel text-[7px] sm:text-[8px] lg:text-[10px] tracking-ultra uppercase text-ink-3">
              Antiquarians · Est. MCMXXIV
            </p>
          </Link>

          {/* Empty spacer for mobile (to balance the menu button) */}
          <div className="lg:hidden w-6"></div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center gap-12 pb-6">
          <div className="rule-thin w-24"></div>
          <nav className="flex items-center gap-10">
            <div className="relative group">
              <Link
                href="/"
                className="font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors inline-flex items-center gap-2 py-3"
              >
                Collection
                <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pt-1">
                <div className="bg-paper paper border border-ink-3/40 shadow-lg min-w-[220px] py-3">
                  <Link href="/archive" className="block px-5 py-2.5 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood hover:bg-paper-2 transition-colors">
                    All Items
                  </Link>
                  <div className="my-2 mx-5 h-px bg-ink-3/25"></div>
                  <Link href="/collections/german-silver" className="block px-5 py-2.5 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood hover:bg-paper-2 transition-colors">
                    German Silver
                  </Link>
                  <Link href="/collections/brass" className="block px-5 py-2.5 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood hover:bg-paper-2 transition-colors">
                    Brass
                  </Link>
                  <Link href="/collections/antique-pots" className="block px-5 py-2.5 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood hover:bg-paper-2 transition-colors">
                    Antique Pots
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/archive" className="font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors">Archive</Link>
            <Link href="/about" className="font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors">Heritage</Link>
            <Link href="/#contact" className="font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors">Correspond</Link>
          </nav>
          <div className="rule-thin w-24"></div>
        </div>

        {/* Double rule (desktop only) */}
        <div className="hidden lg:block">
          <div className="rule-double mb-1"></div>
          <div className="rule-thin"></div>
        </div>

        {/* Search Bar */}
        <div className="py-5 lg:py-6">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-paper-2 paper-deep border-t border-ink-3/30">
          <nav className="px-8 py-8 space-y-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block font-fell text-2xl text-ink-2 hover:text-oxblood transition-colors"
            >
              Collection
            </Link>
            <Link
              href="/archive"
              onClick={() => setMobileOpen(false)}
              className="block font-fell text-2xl text-ink-2 hover:text-oxblood transition-colors"
            >
              Archive
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block font-fell text-2xl text-ink-2 hover:text-oxblood transition-colors"
            >
              Heritage
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block font-fell text-2xl text-ink-2 hover:text-oxblood transition-colors"
            >
              Correspond
            </Link>

            <div className="pt-4 flex items-center gap-4 text-ink-3">
              <span className="rule-thin w-10"></span>
              <span className="font-fell-sc text-[9px] tracking-ultra uppercase">
                Categories
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/collections/german-silver"
                onClick={() => setMobileOpen(false)}
                className="block font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-3 hover:text-oxblood transition-colors"
              >
                German Silver
              </Link>
              <Link
                href="/collections/brass"
                onClick={() => setMobileOpen(false)}
                className="block font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-3 hover:text-oxblood transition-colors"
              >
                Brass
              </Link>
              <Link
                href="/collections/antique-pots"
                onClick={() => setMobileOpen(false)}
                className="block font-fell-sc text-[11px] tracking-wide3 uppercase text-ink-3 hover:text-oxblood transition-colors"
              >
                Antique Pots
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}