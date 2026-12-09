// Light and dark themes. Every visit opens in light (a tiny script in
// index.html sets it before the page first paints); ⌘D switches for that visit
// only, so the next launch is light again.
import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

export const getTheme = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark');

export function setTheme(t: Theme) {
  const apply = () => {
    document.documentElement.classList.toggle('light', t === 'light');
    window.dispatchEvent(new CustomEvent('octo-theme', { detail: t }));
  };
  // Cross-fade where the browser supports view transitions (and motion is welcome).
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(apply);
  else apply();
}

export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark');

// The current theme, kept in step with the switch and the shortcut.
export function useTheme() {
  const [theme, set] = useState<Theme>(getTheme);
  useEffect(() => {
    const on = (e: Event) => set((e as CustomEvent<Theme>).detail);
    window.addEventListener('octo-theme', on);
    return () => window.removeEventListener('octo-theme', on);
  }, []);
  return theme;
}

// ⌘D on a Mac, Ctrl+D elsewhere. This overrides the browser's bookmark shortcut on this page.
export function useThemeShortcut() {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
}
