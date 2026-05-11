export const MOODS = [
  {
    id: 'happy',
    name: 'Happy',
    icon: '😊',
    shortLabel: 'Joyful',
    description: 'Bright, open, grateful energy.',
    quote: 'Small moments of joy still matter.',
    promptTone: 'warm sunlight, gratitude, and gentle momentum',
    gradient: 'from-amber-300 via-orange-300 to-rose-300',
    panel: 'bg-amber-50/75',
    accent: 'text-amber-700',
    border: 'border-amber-200/80',
    glow: 'shadow-[0_28px_80px_-28px_rgba(245,158,11,0.32)]',
  },
  {
    id: 'anxious',
    name: 'Anxious',
    icon: '😳',
    shortLabel: 'Tender',
    description: 'Peach, violet, and soft reassurance.',
    quote: 'You do not need to solve everything tonight.',
    promptTone: 'soft reassurance, grounding, and calm breathing',
    gradient: 'from-orange-200 via-rose-200 to-violet-300',
    panel: 'bg-rose-50/75',
    accent: 'text-rose-700',
    border: 'border-rose-200/80',
    glow: 'shadow-[0_28px_80px_-28px_rgba(244,114,182,0.32)]',
  },
  {
    id: 'calm',
    name: 'Calm',
    icon: '😌',
    shortLabel: 'Grounded',
    description: 'Teal, green, and steady clarity.',
    quote: 'A calm pace is still progress.',
    promptTone: 'grounded reflection, steadiness, and quiet confidence',
    gradient: 'from-teal-300 via-emerald-300 to-cyan-300',
    panel: 'bg-teal-50/75',
    accent: 'text-teal-700',
    border: 'border-teal-200/80',
    glow: 'shadow-[0_28px_80px_-28px_rgba(20,184,166,0.3)]',
  },
  {
    id: 'angry',
    name: 'Angry',
    icon: '😡',
    shortLabel: 'Intense',
    description: 'Deep reds with space to release.',
    quote: 'Your anger is information, not your identity.',
    promptTone: 'steady containment, healthy release, and gentle boundaries',
    gradient: 'from-rose-600 via-red-500 to-orange-400',
    panel: 'bg-rose-50/75',
    accent: 'text-red-700',
    border: 'border-red-200/80',
    glow: 'shadow-[0_28px_80px_-28px_rgba(239,68,68,0.3)]',
  },
  {
    id: 'sad',
    name: 'Sad',
    icon: '😭',
    shortLabel: 'Soft',
    description: 'Quiet blues for tender moments.',
    quote: 'A soft heart still deserves care.',
    promptTone: 'compassion, patience, and one small next step',
    gradient: 'from-sky-300 via-blue-300 to-indigo-300',
    panel: 'bg-sky-50/75',
    accent: 'text-sky-700',
    border: 'border-sky-200/80',
    glow: 'shadow-[0_28px_80px_-28px_rgba(59,130,246,0.28)]',
  },
];

export const DEFAULT_MOOD = MOODS[2];

export function getMoodById(id) {
  if (!id) {
    return null;
  }

  return MOODS.find((mood) => mood.id === id) || null;
}

export function getMoodByName(name) {
  if (!name) {
    return null;
  }

  return MOODS.find((mood) => mood.name.toLowerCase() === String(name).toLowerCase()) || null;
}

export function resolveMood(input) {
  if (!input) {
    return DEFAULT_MOOD;
  }

  if (typeof input === 'string') {
    return getMoodById(input) || getMoodByName(input) || DEFAULT_MOOD;
  }

  return getMoodById(input.id) || getMoodByName(input.name) || DEFAULT_MOOD;
}
