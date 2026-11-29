'use client';

import { Search } from 'lucide-react';
import { openSearch } from './CommandPalette';

export function SearchButton({ label = 'Search the website' }) {
  return (
    <button type="button" onClick={openSearch} className="inline-flex h-12 items-center gap-3 rounded-md bg-ink-900 px-6 font-semibold text-white hover:bg-ink-700">
      <Search className="h-5 w-5" aria-hidden="true" /> {label}
      <span className="hidden rounded border border-white/30 px-1.5 font-mono text-xs lg:inline">Ctrl K</span>
    </button>
  );
}
