import { DEFAULT_MOOD, resolveMood } from '@/lib/moods';
import { createEntryId, safeParseJson, sanitizeText } from '@/lib/utils';

const STORAGE_KEYS = {
  selectedMood: 'moodmate:selectedMood',
  journalEntries: 'moodmate:journalEntries',
};

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readStorage(key, fallback) {
  if (!canUseStorage()) {
    return fallback;
  }

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? safeParseJson(rawValue, fallback) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (!canUseStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is intentionally best-effort.
  }
}

export function getSelectedMood() {
  const mood = readStorage(STORAGE_KEYS.selectedMood, null);
  return mood ? resolveMood(mood) : null;
}

export function setSelectedMood(mood) {
  writeStorage(STORAGE_KEYS.selectedMood, resolveMood(mood));
}

export function clearSelectedMood() {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEYS.selectedMood);
}

export function getJournalEntries() {
  const entries = readStorage(STORAGE_KEYS.journalEntries, []);

  return Array.isArray(entries)
    ? entries
        .map((entry) => normalizeJournalEntry(entry))
        .filter(Boolean)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    : [];
}

export function saveJournalEntry(entry) {
  const entries = getJournalEntries();
  const normalizedEntry = normalizeJournalEntry(entry);

  if (!normalizedEntry) {
    return [];
  }

  const nextEntries = [normalizedEntry, ...entries.filter((item) => item.id !== normalizedEntry.id)];
  writeStorage(STORAGE_KEYS.journalEntries, nextEntries);
  return nextEntries;
}

export function deleteJournalEntry(id) {
  const nextEntries = getJournalEntries().filter((entry) => entry.id !== id);
  writeStorage(STORAGE_KEYS.journalEntries, nextEntries);
  return nextEntries;
}

export function clearJournalEntries() {
  writeStorage(STORAGE_KEYS.journalEntries, []);
}

export function normalizeJournalEntry(entry) {
  if (!entry || typeof entry !== 'object') {
    return null;
  }

  const mood = resolveMood(entry.mood || entry.moodId || DEFAULT_MOOD);
  const journalText = sanitizeText(entry.journalText || entry.entry || '').trim();

  if (!journalText) {
    return null;
  }

  return {
    id: entry.id || createEntryId(),
    timestamp: entry.timestamp || new Date().toISOString(),
    mood,
    moodId: mood.id,
    journalText,
    response: normalizeResponse(entry.response || entry.aiResponse || entry.aiFeedback),
    modelUsed: entry.modelUsed || 'unknown',
  };
}

function normalizeResponse(response) {
  if (!response) {
    return {
      support: '',
      copingSuggestion: '',
      affirmation: '',
      rawText: '',
    };
  }

  if (typeof response === 'string') {
    return {
      support: response,
      copingSuggestion: '',
      affirmation: '',
      rawText: response,
    };
  }

  return {
    support: response.support || '',
    copingSuggestion: response.copingSuggestion || '',
    affirmation: response.affirmation || '',
    rawText: response.rawText || [response.support, response.copingSuggestion, response.affirmation].filter(Boolean).join('\n\n'),
  };
}
