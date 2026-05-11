'use client';

import { motion } from 'framer-motion';

const sections = [
  {
    key: 'support',
    label: 'Emotional support',
    icon: '🫶',
  },
  {
    key: 'copingSuggestion',
    label: 'One coping step',
    icon: '🌿',
  },
  {
    key: 'affirmation',
    label: 'Positive affirmation',
    icon: '✨',
  },
];

export default function AIResponseCard({ response, mood, modelUsed = '' }) {
  if (!response) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel overflow-hidden rounded-[30px] border border-white/50 shadow-glow"
    >
      <div className={`bg-gradient-to-r ${mood?.gradient || 'from-slate-400 via-slate-300 to-slate-200'} p-6 text-white`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-4xl"
            >
              {mood?.icon || '💬'}
            </motion.span>
            <div>
              <h2 className="text-2xl font-semibold">MoodMate response</h2>
              <p className="mt-1 text-sm text-white/85">Support tailored to your {mood?.name?.toLowerCase() || 'current'} moment.</p>
            </div>
          </div>

          {modelUsed ? (
            <span className="rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] backdrop-blur">
              {modelUsed}
            </span>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-3">
        {sections.map((section, index) => (
          <motion.article
            key={section.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/5 text-xl ${mood?.accent || 'text-slate-700'}`}>
                {section.icon}
              </span>
              <h3 className="text-base font-semibold text-slate-900">{section.label}</h3>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {response[section.key] || 'A gentle response is on the way.'}
            </p>
          </motion.article>
        ))}
      </div>

      {response.rawText ? (
        <div className="border-t border-white/50 px-5 pb-5 sm:px-6 sm:pb-6">
          <details className="rounded-[20px] border border-slate-200/80 bg-slate-50/80 p-4">
            <summary className="cursor-pointer text-sm font-medium text-slate-700">View full response</summary>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">{response.rawText}</p>
          </details>
        </div>
      ) : null}
    </motion.section>
  );
}
