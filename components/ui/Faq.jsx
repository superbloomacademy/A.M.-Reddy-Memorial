'use client';

import { linkify } from './AutoLink';
import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';

/** Searchable FAQ accordion (native <details>, works without JavaScript). */
export default function Faq({ items }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const w = q.toLowerCase().trim();
    return w ? items.filter((f) => (f.q + ' ' + f.a).toLowerCase().includes(w)) : items;
  }, [q, items]);

  return (
    <div>
      <label className="relative block max-w-md">
        <span className="sr-only">Search questions</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search questions…"
          className="h-12 w-full rounded-md border border-line bg-surface pl-10 pr-3 outline-none focus:border-ink-700"
        />
      </label>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {shown.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-lg font-semibold">
              {f.q}
              <Plus className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="max-w-3xl pb-6 text-muted">{linkify(f.a)}</p>
          </details>
        ))}
        {shown.length === 0 && <p className="py-6 text-muted">No matching questions. Call us on +91 95502 54554.</p>}
      </div>
    </div>
  );
}
