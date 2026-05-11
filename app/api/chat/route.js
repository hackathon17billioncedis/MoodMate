import { NextResponse } from 'next/server';
import { generateMoodMateResponse } from '@/lib/ai';
import { resolveMood } from '@/lib/moods';
import { sanitizeText } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const payload = await request.json();
    const mood = resolveMood(payload?.mood || payload?.moodId || payload?.moodName);
    const journalText = sanitizeText(payload?.journalText || payload?.entry || payload?.text);

    if (!journalText) {
      return NextResponse.json(
        { success: false, error: 'A journal entry is required.' },
        { status: 400 }
      );
    }

    const result = await generateMoodMateResponse({
      moodId: mood.id,
      journalText,
    });

    return NextResponse.json(
      {
        success: true,
        response: result.response,
        modelUsed: result.modelUsed,
        fallbackUsed: result.fallbackUsed,
        fallbackReason: result.fallbackReason || '',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'MoodMate could not process this request right now.',
        detail: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
