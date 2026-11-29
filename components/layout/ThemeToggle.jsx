'use client';

import { Moon, Sun } from 'lucide-react';

/** Theme is applied before paint by the inline script in app/layout.jsx; this only flips it. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('amrn-theme', next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-muted hover:border-ink-700 hover:text-fg"
      aria-label="Switch between light and dark theme"
    >
      <Moon className="h-4 w-4 dark-hidden" aria-hidden="true" />
      <Sun className="h-4 w-4 light-hidden" aria-hidden="true" />
    </button>
  );
}
