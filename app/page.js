'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import MoodSelector from '@/components/MoodSelector';
import { DEFAULT_MOOD, MOODS } from '@/lib/moods';
import { getSelectedMood, setSelectedMood as persistSelectedMood } from '@/lib/storage';

const features = [
  {
    title: 'Emotionally safe',
    copy: 'MoodMate keeps the tone warm, grounded, and non-clinical so reflection feels supportive instead of heavy.',
  },
  {
    title: 'Private by default',
    copy: 'Entries, mood selections, and response history stay in localStorage on the user’s device.',
  },
  {
    title: 'Pattern aware',
    copy: 'A history dashboard surfaces repeated moods and recent journaling activity at a glance.',
  },
];

export default function HomePage() {
  const [selectedMood, setSelectedMood] = useState(null);
  const activeMood = selectedMood || DEFAULT_MOOD;

  useEffect(() => {
    const savedMood = getSelectedMood();

    if (savedMood) {
      setSelectedMood(savedMood);
    }
  }, []);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    persistSelectedMood(mood);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="space-y-8 pb-8"
    >
      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <div className="glass-panel rounded-[36px] border border-white/50 p-6 shadow-glow sm:p-8 lg:p-10">
          <span className="inline-flex rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            Emotional wellness journaling
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            A warm AI companion for the moments you want to understand better.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            MoodMate helps people slow down, name what they feel, write with honesty, and receive a calm response that feels human.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/journal"
              className="soft-outline rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Start journaling
            </Link>
            <Link
              href="/history"
              className="soft-outline rounded-full border border-slate-200/80 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-soft transition hover:-translate-y-0.5 hover:bg-white"
            >
              View history
            </Link>
          </div>
        </div>

        <motion.aside
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-panel rounded-[32px] border border-white/50 p-6 shadow-glow"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Today&apos;s mood</p>
            <div className={`mt-4 rounded-[28px] bg-gradient-to-br ${activeMood.gradient} p-5 text-white shadow-soft`}>
              <div className="flex items-center gap-4">
              <span className="text-5xl">{activeMood.icon}</span>
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-white/80">Current selection</p>
                <h2 className="mt-1 text-2xl font-semibold">{selectedMood ? activeMood.name : 'Choose a mood'}</h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/90">
              {selectedMood ? activeMood.quote : 'Pick the feeling that fits today, and MoodMate will take it from there.'}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white/12 p-3 backdrop-blur">
                <p className="text-white/75">Mood themes</p>
                <p className="mt-1 font-semibold">{MOODS.length} options</p>
              </div>
              <div className="rounded-2xl bg-white/12 p-3 backdrop-blur">
                <p className="text-white/75">Tone</p>
                <p className="mt-1 font-semibold">{selectedMood ? activeMood.shortLabel : 'Start here'}</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Choose a mood</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl">Start from the feeling that is closest to you.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-500">
            Your choice shapes the visual tone and the way MoodMate responds inside the journal.
          </p>
        </div>

        <MoodSelector selectedMoodId={selectedMood?.id || ''} onSelect={handleMoodSelect} />
      </section>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeMood.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="glass-panel rounded-[32px] border border-white/50 p-6 shadow-glow sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${activeMood.accent}`}>
                Mood reflection
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-slate-950">
                {activeMood.name} is the emotional weather we&apos;ll honor today.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                MoodMate will help turn that feeling into a thoughtful journal entry and a response that stays grounded, warm, and concise.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-500">Supportive quote</p>
              <p className="mt-4 text-lg leading-8 text-slate-800">“{activeMood.quote}”</p>
              <div className={`mt-5 inline-flex rounded-full bg-gradient-to-r ${activeMood.gradient} px-4 py-2 text-sm font-semibold text-white shadow-soft`}>
                Ready when you are
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="glass-panel rounded-[28px] border border-white/50 p-5 shadow-soft">
            <h3 className="text-lg font-semibold text-slate-950">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{feature.copy}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
}
