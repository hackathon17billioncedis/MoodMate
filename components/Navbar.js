'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getSelectedMood } from '@/lib/storage';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { href: '/', label: 'Home' },
  { href: '/journal', label: 'Journal' },
  { href: '/history', label: 'History' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    setSelectedMood(getSelectedMood());
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-40 border-b border-white/40 bg-white/55 backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-orange-300 to-rose-300 text-xl shadow-soft">
            ✦
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">MoodMate</p>
            <p className="text-sm text-slate-600">A calm space for emotional reflection</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex flex-wrap items-center gap-2">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active ? 'bg-slate-900 text-white shadow-soft' : 'bg-white/70 text-slate-700 hover:bg-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />

          {selectedMood ? (
            <div className="rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm text-slate-700 shadow-soft">
              Feeling {selectedMood.icon} {selectedMood.name}
            </div>
          ) : (
            <div className="rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm text-slate-500 shadow-soft">
              Choose a mood to begin
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
