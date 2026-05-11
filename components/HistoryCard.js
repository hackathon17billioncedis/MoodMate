'use client';

import { motion } from 'framer-motion';
import { formatTimestamp, truncateText } from '@/lib/utils';

export default function HistoryCard({ entry, onDelete }) {
  const mood = entry.mood;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="glass-panel overflow-hidden rounded-[28px] border border-white/50 shadow-glow"
    >
      <div className={`bg-gradient-to-r ${mood?.gradient || 'from-slate-400 via-slate-300 to-slate-200'} p-5 text-white`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{mood?.icon || '📝'}</span>
            <div>
              <h3 className="text-lg font-semibold">{mood?.name || 'Reflection'}</h3>
              <p className="text-sm text-white/85">{formatTimestamp(entry.timestamp)}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDelete?.(entry.id)}
            className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] backdrop-blur transition hover:bg-white/20"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Journal entry</p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {truncateText(entry.journalText, 240)}
          </p>
        </div>

        <div className="rounded-[22px] border border-slate-200/80 bg-slate-50/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">AI preview</p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {truncateText(entry.response?.support || entry.response?.rawText || '', 190) || 'No AI response saved.'}
          </p>
        </div>

        {entry.response?.copingSuggestion ? (
          <p className="text-sm leading-7 text-slate-600">
            <span className="font-semibold text-slate-900">Coping suggestion:</span> {truncateText(entry.response.copingSuggestion, 120)}
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}
