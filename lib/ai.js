import { DEFAULT_MOOD, getMoodById, resolveMood } from '@/lib/moods';
import { sanitizeText, validateJournalEntry } from '@/lib/utils';

export const PRIMARY_MODEL = 'mistralai/mistral-small-3.2-24b-instruct';
export const FALLBACK_MODEL = 'mistralai/mistral-nemo';
export const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const SYSTEM_PROMPT = `You are MoodMate, a warm and emotionally intelligent wellness companion.

Your role:
- respond empathetically
- validate emotions gently
- avoid sounding robotic
- avoid toxic positivity
- provide calm supportive guidance
- keep responses concise but meaningful
- speak naturally and warmly

Never diagnose mental illness.
Never shame the user.
Never sound clinical unless necessary.`;

const REQUEST_TIMEOUT_MS = 18000;

export function buildUserPrompt({ mood, journalText }) {
  return [
    `Mood: ${mood.name}`,
    `Mood energy: ${mood.promptTone}`,
    `User journal entry: ${journalText}`,
    '',
    'Return ONLY valid JSON with the following keys:',
    '{ "support": string, "copingSuggestion": string, "affirmation": string }',
    '',
    'Rules:',
    '- support should validate the feeling in a gentle natural tone',
    '- copingSuggestion should be one practical, calming next step',
    '- affirmation should be short, encouraging, and grounded',
    '- avoid diagnosing, shaming, or toxic positivity',
    '- keep each field concise but meaningful',
  ].join('\n');
}

export function parseResponseContent(content) {
  const cleanedContent = stripCodeFences(String(content || '')).trim();

  if (!cleanedContent) {
    return null;
  }

  const parsedJson = tryParseJson(cleanedContent);

  if (parsedJson) {
    return normalizeResponseObject(parsedJson, cleanedContent);
  }

  return normalizeResponseObject(extractLabelledSections(cleanedContent), cleanedContent);
}

export function buildFallbackResponse(mood) {
  return {
    support: `It makes sense that you're feeling ${mood.name.toLowerCase()} right now. You do not have to carry it perfectly to be worthy of care.`,
    copingSuggestion: 'Try one slow breath in and out, then write one sentence about what you need most in this moment.',
    affirmation: 'You are allowed to take this one gentle step at a time.',
    rawText: '',
  };
}

export async function generateMoodMateResponse({ moodId, journalText }) {
  const mood = resolveMood(getMoodById(moodId) || DEFAULT_MOOD);
  const cleanJournalText = sanitizeText(journalText);
  const validation = validateJournalEntry(cleanJournalText);

  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: buildUserPrompt({ mood, journalText: cleanJournalText }) },
  ];

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return {
      response: buildFallbackResponse(mood),
      modelUsed: 'local-fallback',
      fallbackUsed: true,
      fallbackReason: 'Missing OPENROUTER_API_KEY',
    };
  }

  try {
    const primaryResult = await callModel({
      apiKey,
      model: PRIMARY_MODEL,
      messages,
    });

    return {
      response: parseResponseContent(primaryResult) || buildFallbackResponse(mood),
      modelUsed: PRIMARY_MODEL,
      fallbackUsed: false,
      fallbackReason: '',
    };
  } catch (primaryError) {
    try {
      const fallbackResult = await callModel({
        apiKey,
        model: FALLBACK_MODEL,
        messages,
      });

      return {
        response: parseResponseContent(fallbackResult) || buildFallbackResponse(mood),
        modelUsed: FALLBACK_MODEL,
        fallbackUsed: true,
        fallbackReason: primaryError.message,
      };
    } catch (fallbackError) {
      return {
        response: buildFallbackResponse(mood),
        modelUsed: 'local-fallback',
        fallbackUsed: true,
        fallbackReason: fallbackError.message || primaryError.message,
      };
    }
  }
}

async function callModel({ apiKey, model, messages }) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'MoodMate',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 350,
      }),
    });

    if (!response.ok) {
      const errorBody = await safelyReadErrorBody(response);
      throw new Error(errorBody || `OpenRouter request failed with status ${response.status}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('OpenRouter returned an empty response.');
    }

    return content;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function safelyReadErrorBody(response) {
  try {
    const text = await response.text();
    return text ? text.slice(0, 240) : '';
  } catch {
    return '';
  }
}

function stripCodeFences(text) {
  return text.replace(/^```(?:json)?\s*/i, '').replace(/```$/i, '').trim();
}

function tryParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');

    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      return null;
    }

    try {
      return JSON.parse(text.slice(firstBrace, lastBrace + 1));
    } catch {
      return null;
    }
  }
}

function extractLabelledSections(text) {
  const supportMatch = text.match(/support[:\-\s]*([\s\S]*?)(?=\n(?:coping suggestion|coping|affirmation)[:\-\s]|$)/i);
  const copingMatch = text.match(/coping(?: suggestion)?[:\-\s]*([\s\S]*?)(?=\n(?:support|affirmation)[:\-\s]|$)/i);
  const affirmationMatch = text.match(/affirmation[:\-\s]*([\s\S]*?)(?=\n(?:support|coping suggestion|coping)[:\-\s]|$)/i);

  return {
    support: supportMatch?.[1]?.trim() || '',
    copingSuggestion: copingMatch?.[1]?.trim() || '',
    affirmation: affirmationMatch?.[1]?.trim() || '',
    rawText: text,
  };
}

function normalizeResponseObject(value, fallbackText) {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const support = cleanResponseField(value.support || value.emotionalSupport || value.message || '');
  const copingSuggestion = cleanResponseField(value.copingSuggestion || value.coping || value.action || '');
  const affirmation = cleanResponseField(value.affirmation || value.reassurance || value.positiveAffirmation || '');

  if (!support && !copingSuggestion && !affirmation) {
    return null;
  }

  return {
    support: support || fallbackText,
    copingSuggestion: copingSuggestion || 'Take one slow breath and choose one tiny act of care for the next five minutes.',
    affirmation: affirmation || 'You are doing your best, and that is enough for this moment.',
    rawText: fallbackText,
  };
}

function cleanResponseField(value) {
  return String(value || '').trim().replace(/\s+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
}
