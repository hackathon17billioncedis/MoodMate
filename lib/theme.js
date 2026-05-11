export const THEME_STORAGE_KEY = 'moodmate:theme';
export const THEME_OPTIONS = ['system', 'light', 'dark'];

export function getSystemTheme() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getResolvedTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    return theme;
  }

  return getSystemTheme();
}

export function getStoredTheme() {
  if (typeof window === 'undefined') {
    return 'system';
  }

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) || 'system';
  } catch {
    return 'system';
  }
}

export function setStoredTheme(theme) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Theme persistence is best-effort.
  }
}

export function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') {
    return;
  }

  const resolvedTheme = getResolvedTheme(theme);
  const root = document.documentElement;

  root.dataset.theme = resolvedTheme;
  root.style.colorScheme = resolvedTheme;
}
