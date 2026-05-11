'use client';

import { motion } from 'framer-motion';

export default function LoadingSpinner({ label = 'MoodMate is shaping a gentle response...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 shadow-soft"
      >
        <div className="h-8 w-8 rounded-full border-4 border-slate-200 border-t-amber-400" />
      </motion.div>
      <p className="max-w-sm text-sm leading-6 text-slate-600">{label}</p>
    </div>
  );
}
