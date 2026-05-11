import { format } from 'date-fns';

export const MAX_JOURNAL_CHARACTERS = 4000;

export function safeParseJson(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function createEntryId() {
  return `entry_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function sanitizeText(text) {
  if (typeof text !== 'string') {
    return '';
  }

  return text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').trim();
}

export function validateJournalEntry(entry) {
  const cleanEntry = sanitizeText(entry);

  if (!cleanEntry) {
    return { isValid: false, error: 'Write a little about what is on your mind first.' };
  }

  if (cleanEntry.length > MAX_JOURNAL_CHARACTERS) {
    return {
      isValid: false,
      error: `Journal entries are limited to ${MAX_JOURNAL_CHARACTERS.toLocaleString()} characters.`,
    };
  }

  return { isValid: true, error: '' };
}

export function truncateText(text, maxLength = 160) {
  if (!text) {
    return '';
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export function formatTimestamp(timestamp) {
  if (!timestamp) {
    return 'Recently';
  }

  return format(new Date(timestamp), 'MMM d, yyyy • h:mm a');
}

export function toReadableDate(timestamp) {
  if (!timestamp) {
    return 'Unknown date';
  }

  return format(new Date(timestamp), 'EEEE, MMMM d');
}

export function getMoodCounts(entries = []) {
  return entries.reduce((accumulator, entry) => {
    const moodId = entry?.mood?.id || entry?.moodId || 'unknown';
    accumulator[moodId] = (accumulator[moodId] || 0) + 1;
    return accumulator;
  }, {});
}

export function getDominantMood(entries = []) {
  const counts = getMoodCounts(entries);
  const winningMoodId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
  return winningMoodId || null;
}

export function countRecentEntries(entries = [], days = 7) {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;

  return entries.filter((entry) => new Date(entry.timestamp).getTime() >= cutoff).length;
}
