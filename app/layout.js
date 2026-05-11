import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'MoodMate | Emotional Wellness Journaling',
  description: 'A warm, AI-powered journaling platform for emotional reflection, support, and growth.',
  applicationName: 'MoodMate',
  metadataBase: new URL('https://moodmate.vercel.app'),
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fbf4eb',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var theme = localStorage.getItem('moodmate:theme') || 'system';
                  var resolvedTheme = theme === 'dark' || theme === 'light'
                    ? theme
                    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.dataset.theme = resolvedTheme;
                  document.documentElement.style.colorScheme = resolvedTheme;
                } catch (error) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-[#fbf4eb] text-slate-900">
        <div className="fixed inset-0 -z-20 overflow-hidden">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl" />
          <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-sky-200/25 blur-3xl" />
        </div>

        <div className="relative isolate min-h-screen">
          <Navbar />
          <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
