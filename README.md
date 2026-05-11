# MoodMate

MoodMate is an emotionally intelligent journaling platform that helps people name how they feel, write with honesty, and receive calm AI-generated support in return.

It is built with Next.js App Router, React, Tailwind CSS, and Framer Motion, and is optimized for Vercel deployment.

## What it does

- Lets users choose a mood before journaling
- Stores the selected mood, journal entries, timestamps, and AI feedback in `localStorage`
- Sends mood-aware journal prompts to a secure server-side OpenRouter API route
- Falls back to a secondary OpenRouter model automatically if the primary model fails
- Shows journal history and mood patterns in a responsive dashboard

## Tech Stack

- Next.js 14 App Router
- React 18
- JavaScript
- Tailwind CSS
- Framer Motion
- OpenRouter API
- localStorage for browser persistence

## Features

- Warm, calming, premium UI
- Mobile-first responsive layout
- Mood-based themes and gradients
- Animated landing page
- Secure server-side AI requests
- Automatic OpenRouter model fallback
- Journal history with delete support
- Mood trend visualization
- Accessible controls and soft motion

## Folder Structure

```text
MoodMate/
├── app/
│   ├── api/chat/route.js
│   ├── globals.css
│   ├── history/page.js
│   ├── journal/page.js
│   ├── layout.js
│   └── page.js
├── components/
│   ├── AIResponseCard.js
│   ├── HistoryCard.js
│   ├── JournalBox.js
│   ├── LoadingSpinner.js
│   ├── MoodCard.js
│   ├── MoodSelector.js
│   └── Navbar.js
├── lib/
│   ├── ai.js
│   ├── moods.js
│   ├── storage.js
│   └── utils.js
├── public/
│   └── icons/
├── .env.local
├── jsconfig.json
├── next.config.js
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Installation

```bash
npm install
```

## Environment Variables

Create or update `.env.local`:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If `OPENROUTER_API_KEY` is missing, MoodMate will still show a safe local fallback response so the app remains usable in development.

## Running Locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## OpenRouter Setup

MoodMate uses the OpenRouter chat completions endpoint:

```text
https://openrouter.ai/api/v1/chat/completions
```

Primary model:

- `mistralai/mistral-small-3.2-24b-instruct`

Fallback model:

- `mistralai/mistral-nemo`

The backend tries the primary model first and automatically retries with the fallback model if the request fails due to timeout, rate limit, or provider errors.

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the repo into Vercel.
3. Add `OPENROUTER_API_KEY` and `NEXT_PUBLIC_SITE_URL` in Vercel project settings.
4. Deploy.

The app is already structured for the App Router and uses a server-side route for AI requests, which keeps the API key off the client.

## Data Storage

MoodMate stores the following in browser `localStorage`:

- Selected mood
- Journal entries
- AI response payloads
- Timestamps

This makes the app simple to run without a database while still preserving a useful private history.

## Roadmap

- User accounts and encrypted cloud sync
- Export to PDF or Markdown
- Calendar-based mood timeline
- Rich analytics and streak tracking
- Guided journaling prompts
- Crisis support resources
- Optional dark mode

## Future Improvements

- Add semantic search across entries
- Add chart components for weekly/monthly mood trends
- Add server persistence for multi-device access
- Add email reminders and journaling streaks
- Add shareable reflection cards

## Notes

- The UI is optimized for touch and smaller screens first.
- The API route uses `fetch()` and `async/await` with structured JSON responses.
- MoodMate avoids diagnosing mental health conditions and keeps the response style supportive and concise.
