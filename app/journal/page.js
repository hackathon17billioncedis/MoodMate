'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AIResponseCard from '@/components/AIResponseCard';
import JournalBox from '@/components/JournalBox';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getSelectedMood, saveJournalEntry } from '@/lib/storage';
import { createEntryId } from '@/lib/utils';

export default function JournalPage() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [journalText, setJournalText] = useState('');
  const [response, setResponse] = useState(null);
  const [modelUsed, setModelUsed] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const mood = getSelectedMood();
    setIsHydrated(true);

    if (!mood) {
      router.replace('/');
      return;
    }

    setSelectedMood(mood);
  }, [router]);

  const handleSubmit = async () => {
    const trimmedText = journalText.trim();

    if (!trimmedText) {
      setError('Write a few words before asking MoodMate for support.');
      return;
    }

    setError('');
    setNotice('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          moodId: selectedMood.id,
          journalText: trimmedText,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'MoodMate could not respond right now.');
      }

      setResponse(data.response);
      setModelUsed(data.modelUsed || '');
      setNotice(data.fallbackUsed ? 'A safe fallback response was used because the primary model was unavailable.' : 'Response generated and saved locally.');

      saveJournalEntry({
        id: createEntryId(),
        timestamp: new Date().toISOString(),
        mood: selectedMood,
        journalText: trimmedText,
        response: data.response,
        modelUsed: data.modelUsed || 'unknown',
      });

      setJournalText('');
    } catch (err) {
      setError(err.message || 'Something went wrong while asking MoodMate.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isHydrated || !selectedMood) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner label="Loading your safe journaling space..." />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 pb-8"
    >
      <section className="glass-panel rounded-[36px] border border-white/50 p-6 shadow-glow sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${selectedMood.gradient} text-3xl text-white shadow-soft`}>
              {selectedMood.icon}
            </div>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${selectedMood.accent}`}>
                Current feeling
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-950">{selectedMood.name}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{selectedMood.quote}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push('/history')}
            className="soft-outline rounded-full border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-soft transition hover:-translate-y-0.5 hover:bg-white"
          >
            View history
          </button>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <JournalBox
            value={journalText}
            onChange={setJournalText}
            mood={selectedMood}
            placeholder={`Write freely about what is happening while you feel ${selectedMood.name.toLowerCase()}...`}
          />

          {error ? (
            <div className="rounded-[24px] border border-rose-200/70 bg-rose-50/90 p-4 text-sm leading-7 text-rose-700 shadow-soft">
              {error}
            </div>
          ) : null}

          {notice ? (
            <div className="rounded-[24px] border border-emerald-200/70 bg-emerald-50/90 p-4 text-sm leading-7 text-emerald-700 shadow-soft">
              {notice}
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={isLoading}
              className={`soft-outline rounded-full px-6 py-3 text-sm font-semibold text-white shadow-soft transition ${
                isLoading ? 'cursor-not-allowed bg-slate-400' : `bg-gradient-to-r ${selectedMood.gradient}`
              }`}
            >
              {isLoading ? 'Asking MoodMate...' : 'Ask MoodMate'}
            </motion.button>

            <button
              type="button"
              onClick={() => setJournalText('')}
              className="soft-outline rounded-full border border-slate-200/80 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-soft transition hover:-translate-y-0.5 hover:bg-white"
            >
              Clear draft
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-panel rounded-[32px] border border-white/50 p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">How MoodMate responds</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>• emotional support that validates what you wrote</li>
              <li>• one practical coping suggestion</li>
              <li>• one calm affirmation you can carry forward</li>
            </ul>
          </div>

          {isLoading ? (
            <LoadingSpinner label="MoodMate is carefully composing something supportive..." />
          ) : (
            <div className="rounded-[28px] border border-dashed border-slate-200/80 bg-white/70 p-6 text-sm leading-7 text-slate-600 shadow-soft">
              Your response will appear here after you ask MoodMate.
            </div>
          )}
        </div>
      </section>

      {response ? (
        <AIResponseCard response={response} mood={selectedMood} modelUsed={modelUsed} />
      ) : null}
    </motion.div>
  );
}
