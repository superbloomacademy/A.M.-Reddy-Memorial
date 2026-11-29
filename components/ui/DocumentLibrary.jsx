'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import DocumentRow from './DocumentRow';

const PAGE = 40;

export default function DocumentLibrary({ docs }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [year, setYear] = useState('All');
  const [limit, setLimit] = useState(PAGE);

  const cats = useMemo(() => {
    const m = new Map();
    for (const d of docs) m.set(d.category, (m.get(d.category) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [docs]);
  const years = useMemo(() => [...new Set(docs.map((d) => d.year).filter(Boolean))].sort().reverse(), [docs]);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return docs.filter(
      (d) =>
        (cat === 'All' || d.category === cat) &&
        (year === 'All' || d.year === year) &&
        words.every((w) => `${d.title} ${d.group} ${d.category}`.toLowerCase().includes(w))
    );
  }, [docs, q, cat, year]);

  const reset = (fn) => (v) => {
    fn(v);
    setLimit(PAGE);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="space-y-6 lg:sticky lg:top-28">
          <label className="relative block">
            <span className="sr-only">Search documents</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => reset(setQ)(e.target.value)}
              placeholder="Search titles…"
              className="h-12 w-full rounded-md border border-line bg-surface pl-10 pr-3 outline-none focus:border-ink-700"
            />
          </label>
          <fieldset>
            <legend className="title-block mb-2 text-muted">Category</legend>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
              {[['All', docs.length], ...cats].map(([c, n]) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => reset(setCat)(c)}
                  className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm ${cat === c ? 'bg-ink-900 font-semibold text-white' : 'border border-line hover:bg-ink-50 lg:border-0'}`}
                >
                  {c} <span className="font-mono text-xs opacity-70">{n}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="title-block mb-2 block text-muted">Academic year</span>
            <select value={year} onChange={(e) => reset(setYear)(e.target.value)} className="h-11 w-full rounded-md border border-line bg-surface px-3">
              <option>All</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>
      </aside>
      <div className="lg:col-span-9">
        <p className="text-sm text-muted" aria-live="polite">
          Showing {Math.min(limit, shown.length)} of {shown.length} documents
        </p>
        <ul className="mt-3 rounded-sm border border-line bg-surface px-4">
          {shown.slice(0, limit).map((d) => (
            <DocumentRow key={d.href} doc={{ ...d, date: d.date || d.group }} />
          ))}
          {shown.length === 0 && <li className="py-8 text-center text-muted">No documents match. Try a different word or category.</li>}
        </ul>
        {shown.length > limit && (
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="mt-6 rounded-md border border-ink-700 px-5 py-3 font-semibold hover:bg-ink-50">
            Show more
          </button>
        )}
      </div>
    </div>
  );
}
