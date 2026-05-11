'use client';

import { motion } from 'framer-motion';

export default function MoodCard({ mood, selected = false, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect?.(mood)}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border p-5 text-left transition-all duration-300 ${
        selected
          ? 'border-white/70 ring-2 ring-white/80 shadow-[0_28px_80px_-28px_rgba(15,23,42,0.45)]'
          : 'border-white/20 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.24)]'
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-95`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.35),_transparent_44%)]" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/10 to-transparent" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="relative flex h-14 w-14 items-center justify-center">
            {selected ? (
              <>
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-white/20 blur-lg"
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, -16, 0], x: [0, 3, 0], rotate: [0, -12, 12, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-2 -right-2 text-lg"
                >
                  ✨
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, -12, 0], x: [0, -3, 0], rotate: [0, 12, -12, 0] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
                  className="absolute -bottom-1 -left-2 text-lg"
                >
                  ✦
                </motion.span>
              </>
            ) : null}
            <motion.span
              animate={
                selected
                  ? { y: [0, -10, 0], scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }
                  : { y: [0, -5, 0] }
              }
              transition={
                selected
                  ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className={`text-4xl ${selected ? 'drop-shadow-[0_0_20px_rgba(255,255,255,0.55)]' : ''}`}
            >
              {mood.icon}
            </motion.span>
          </div>
          <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-white/90 backdrop-blur">
            {selected ? 'Selected' : 'Tap to choose'}
          </span>
        </div>

        <div className="mt-8 space-y-2 text-white">
          <h3 className="text-xl font-semibold">{mood.name}</h3>
          <p className="max-w-[16ch] text-sm leading-6 text-white/85">{mood.description}</p>
        </div>

        <div className="mt-auto pt-8">
          <p className="text-sm leading-6 text-white/90">“{mood.quote}”</p>
        </div>
      </div>
    </motion.button>
  );
}
