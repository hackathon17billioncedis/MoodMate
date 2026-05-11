'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import HistoryCard from '@/components/HistoryCard';
import { MOODS } from '@/lib/moods';
import { deleteJournalEntry, getJournalEntries } from '@/lib/storage';
import { countRecentEntries, getDominantMood, getMoodCounts } from '@/lib/utils';

export default function HistoryPage() {
  const [entries, setEntries] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadEntries = () => {
      setEntries(getJournalEntries());
      setIsHydrated(true);
    };

    loadEntries();

    window.addEventListener('storage', loadEntries);
    return () => window.removeEventListener('storage', loadEntries);
  }, []);

  const stats = useMemo(() => {
    const dominantMoodId = getDominantMood(entries);
    const dominantMood = MOODS.find((mood) => mood.id === dominantMoodId);
    const moodCounts = getMoodCounts(entries);

    return {
      total: entries.length,
      recent: countRecentEntries(entries, 7),
      dominantMood,
      moodCounts,
      latestTimestamp: entries[0]?.timestamp || '',
    };
  }, [entries]);

  const handleDelete = (entryId) => {
    const confirmed = window.confirm('Delete this journal entry from local history?');

    if (!confirmed) {
      return;
    }

    setEntries(deleteJournalEntry(entryId));
  };

  const dominantMoodLabel = stats.dominantMood ? `${stats.dominantMood.icon} ${stats.dominantMood.name}` : 'No pattern yet';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 pb-8"
    >
      <section className="glass-panel rounded-[36px] border border-white/50 p-6 shadow-glow sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Journal history</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">See how your moods move over time.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          MoodMate stores entries locally in your browser and surfaces patterns so reflection feels easier to revisit.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-[28px] border border-white/50 p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Total entries</p>
          <p className="mt-3 text-4xl font-semibold text-slate-950">{stats.total}</p>
        </div>
        <div className="glass-panel rounded-[28px] border border-white/50 p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Last 7 days</p>
          <p className="mt-3 text-4xl font-semibold text-slate-950">{stats.recent}</p>
        </div>
        <div className="glass-panel rounded-[28px] border border-white/50 p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Dominant mood</p>
          <p className="mt-3 text-2xl font-semibold text-slate-950">{dominantMoodLabel}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {stats.latestTimestamp ? `Latest entry: ${new Date(stats.latestTimestamp).toLocaleDateString()}` : 'No entries yet'}
          </p>
        </div>
      </section>

      <section className="glass-panel rounded-[32px] border border-white/50 p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Mood patterns</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">A quick look at where your reflections have been landing.</h2>
          </div>
          <p className="text-sm leading-6 text-slate-500">Bigger bars mean that mood shows up more often in your journal.</p>
        </div>

        <div className="mt-6 space-y-4">
          {MOODS.map((mood) => {
            const count = stats.moodCounts[mood.id] || 0;
            const width = stats.total ? Math.max(8, (count / stats.total) * 100) : 0;

            return (
              <div key={mood.id} className="grid gap-3 sm:grid-cols-[120px_1fr_48px] sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{mood.icon}</span>
                  <span className="font-medium text-slate-700">{mood.name}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200/80">
                  <div className={`h-full rounded-full bg-gradient-to-r ${mood.gradient}`} style={{ width: `${width}%` }} />
                </div>
                <div className="text-right text-sm font-semibold text-slate-600">{count}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Saved entries</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Your latest reflections.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-500">
            Delete anything you no longer want in local storage. The current browser is the source of truth.
          </p>
        </div>

        {!isHydrated ? (
          <div className="glass-panel rounded-[28px] border border-white/50 p-6 text-sm text-slate-600 shadow-soft">
            Loading your history...
          </div>
        ) : entries.length === 0 ? (
          <div className="glass-panel rounded-[32px] border border-white/50 p-8 text-center shadow-soft">
            <p className="text-2xl font-semibold text-slate-950">No entries yet</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Once you write a journal entry, it will appear here with the AI response and mood context.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 xl:grid-cols-2">
            {entries.map((entry) => (
              <HistoryCard key={entry.id} entry={entry} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
