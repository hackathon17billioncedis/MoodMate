'use client';

import MoodCard from '@/components/MoodCard';
import { MOODS } from '@/lib/moods';

export default function MoodSelector({ selectedMoodId, onSelect, className = '' }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-5 ${className}`.trim()}>
      {MOODS.map((mood) => (
        <MoodCard key={mood.id} mood={mood} selected={selectedMoodId === mood.id} onSelect={onSelect} />
      ))}
    </div>
  );
}
