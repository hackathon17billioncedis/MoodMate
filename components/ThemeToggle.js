'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  applyThemeToDocument,
  getResolvedTheme,
  getStoredTheme,
  setStoredTheme,
} from '@/lib/theme';

const OPTIONS = [
  { value: 'system', label: 'System', icon: '🖥️' },
  { value: 'light', label: 'Light', icon: '☀️' },
  { value: 'dark', label: 'Dark', icon: '🌙' },
];

export default function ThemeToggle() {
  const [theme, setTheme] = useState('system');
  const [resolvedTheme, setResolvedTheme] = useState('light');

  useEffect(() => {
    const storedTheme = getStoredTheme();
    setTheme(storedTheme);
    setResolvedTheme(getResolvedTheme(storedTheme));
    applyThemeToDocument(storedTheme);
  }, []);

  useEffect(() => {
    if (theme !== 'system') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      const nextResolvedTheme = getResolvedTheme('system');
      setResolvedTheme(nextResolvedTheme);
      applyThemeToDocument('system');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const handleChange = (nextTheme) => {
    setTheme(nextTheme);
    setResolvedTheme(getResolvedTheme(nextTheme));
    setStoredTheme(nextTheme);
    applyThemeToDocument(nextTheme);
  };

  return (
    <div className="inline-flex items-center rounded-full border border-white/60 bg-white/75 p-1 shadow-soft backdrop-blur">
      {OPTIONS.map((option) => {
        const active = theme === option.value;

        return (
          <motion.button
            key={option.value}
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => handleChange(option.value)}
            className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition ${
              active
                ? 'bg-slate-950 text-white shadow-soft'
                : 'bg-transparent text-slate-600 hover:bg-white/80 hover:text-slate-900'
            }`}
            aria-pressed={active}
            aria-label={`Switch theme to ${option.label}`}
          >
            <span aria-hidden="true">{option.icon}</span>
            <span>{option.label}</span>
          </motion.button>
        );
      })}
      <span className="ml-1 hidden rounded-full bg-slate-100 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-500 md:inline-flex">
        {resolvedTheme}
      </span>
    </div>
  );
}
