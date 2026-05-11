'use client';

import { motion } from 'framer-motion';
import { MAX_JOURNAL_CHARACTERS } from '@/lib/utils';

export default function JournalBox({
  value,
  onChange,
  mood,
  placeholder = 'Write about what happened, what you felt, and what you need right now...',
}) {
  const charCount = value.length;
  const charactersLeft = MAX_JOURNAL_CHARACTERS - charCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`glass-panel overflow-hidden rounded-[28px] border ${mood?.border || 'border-white/40'} ${mood?.glow || 'shadow-soft'}`}
    >
      <div className={`h-1.5 bg-gradient-to-r ${mood?.gradient || 'from-slate-300 via-slate-200 to-slate-300'}`} />

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.24em] ${mood?.accent || 'text-slate-600'}`}>
              Your private journal
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Let it out, one honest sentence at a time.</h2>
          </div>

          <span
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              mood?.panel || 'bg-white/70'
            } ${mood?.accent || 'text-slate-700'} border ${mood?.border || 'border-white/40'}`}
          >
            {charCount.toLocaleString()} / {MAX_JOURNAL_CHARACTERS.toLocaleString()}
          </span>
        </div>

        <label htmlFor="journal-entry" className="sr-only">
          Journal entry
        </label>

        <textarea
          id="journal-entry"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={12}
          maxLength={MAX_JOURNAL_CHARACTERS}
          className={`mt-5 min-h-[240px] w-full rounded-[24px] border border-white/60 bg-white/75 p-5 text-base leading-7 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-white focus:bg-white focus:ring-4 focus:ring-white/60 sm:text-lg`}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
          <p>{charactersLeft} characters remaining</p>
          <p className="max-w-xl">MoodMate keeps your reflections local to this browser unless you choose to share them.</p>
        </div>
      </div>
    </motion.div>
  );
}
