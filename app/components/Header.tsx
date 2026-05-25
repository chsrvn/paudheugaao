'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/app/lib/theme-context';

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white dark:border-emerald-900 dark:bg-slate-950 shadow-lg backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-block w-9 h-9 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 shadow-md" aria-hidden />
              <span className="text-2xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-400">
                PaudheUgaao
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
              Products
            </Link>
            <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
              Contact
            </Link>

            {/* CTA */}
            <Link href="/products" className="ml-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-md hover:scale-[1.02] transform transition">
              Explore
            </Link>
          </nav>

          {/* Right controls: theme + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-emerald-100 dark:border-emerald-900">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
            <Link href="/" onClick={() => setOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium px-3 py-2 rounded-md hover:bg-emerald-50 dark:hover:bg-slate-800 transition">
              Home
            </Link>
            <Link href="/products" onClick={() => setOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium px-3 py-2 rounded-md hover:bg-emerald-50 dark:hover:bg-slate-800 transition">
              Products
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium px-3 py-2 rounded-md hover:bg-emerald-50 dark:hover:bg-slate-800 transition">
              About
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium px-3 py-2 rounded-md hover:bg-emerald-50 dark:hover:bg-slate-800 transition">
              Contact
            </Link>
            <Link href="/products" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-md">
              Explore
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
