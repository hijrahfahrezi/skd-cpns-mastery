'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, BrainCircuit, LayoutDashboard, ScrollText, Timer } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cheatsheet', label: 'Cheat Sheet', icon: ScrollText },
  { href: '/flashcards', label: 'Flashcard SM-2', icon: BrainCircuit },
  { href: '/simulator', label: 'CAT Simulator', icon: Timer },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white tracking-tight">
              SKD CPNS 2027
            </span>
            <span className="hidden sm:inline-block ml-2 rounded-full bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
              Mastery Lab
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
