'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, CornerDownLeft, Search, X, LayoutGrid } from 'lucide-react';

const EVENT = 'amrn:open-search';
export const openSearch = () => window.dispatchEvent(new Event(EVENT));

let indexPromise = null;
export function loadIndex() {
  indexPromise ??= fetch('/search-index.json')
    .then((r) => {
      if (!r.ok) throw new Error(`search index ${r.status}`);
      return r.json();
    })
    .catch((err) => {
      indexPromise = null; // allow a retry next time search opens
      throw err;
    });
  return indexPromise;
}

/** Simple ranked search: every query word must match; title matches rank higher. */
export function searchItems(items, query, limit = 40) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = [];
  for (const it of items) {
    const title = it.title.toLowerCase();
    const hay = `${title} ${(it.section || '').toLowerCase()} ${(it.text || '').toLowerCase()}`;
    if (!words.every((w) => hay.includes(w))) continue;
    let score = 0;
    for (const w of words) {
      if (title.startsWith(w)) score += 6;
      else if (title.includes(w)) score += 3;
      else score += 1;
    }
    if (it.type === 'page') score += 2;
    scored.push([score, it]);
  }
  return scored.sort((a, b) => b[0] - a[0]).slice(0, limit).map((s) => s[1]);
}

const SUGGESTED = ['Fee structure', 'EAPCET code', 'Results', 'NIRF', 'Anti ragging', 'CSE syllabus', 'AICTE approval', 'Hostel'];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const router = useRouter();

  const show = useCallback(() => {
    setOpen(true);
    setFailed(false);
    loadIndex()
      .then(setItems)
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        show();
      } else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(EVENT, show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(EVENT, show);
    };
  }, [show]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  // Closing clears the query; a new query starts at the first result.
  const close = () => {
    setOpen(false);
    setQ('');
  };
  const search = (value) => {
    setQ(value);
    setActive(0);
  };

  const results = useMemo(() => searchItems(items, q, 30), [items, q]);

  const go = (it) => {
    close();
    if (it.type === 'doc' || /^https?:/.test(it.href)) window.open(it.href, '_blank', 'noopener,noreferrer');
    else router.push(it.href);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-ink-950/60 p-3 pt-[10vh] backdrop-blur-[2px]" onMouseDown={() => close()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="cut-corner w-full max-w-2xl overflow-hidden rounded-sm border border-line bg-surface shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-5 w-5 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => search(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search pages and 880+ documents…"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            aria-label="Search"
          />
          <button type="button" onClick={() => close()} className="rounded p-1 text-muted hover:text-fg" aria-label="Close search">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!q && (
            <div className="p-3">
              <p className="title-block mb-3 text-muted">Try</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED.map((s) => (
                  <button key={s} type="button" onClick={() => search(s)} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-ink-700">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {failed && (
            <p role="alert" className="p-6 text-center text-ribbon-600">
              Search could not load. Check your internet connection, then close and reopen search.
            </p>
          )}
          {!failed && q && items.length > 0 && results.length === 0 && <p className="p-6 text-center text-muted">No results for “{q}”. Try a shorter word.</p>}
          <ul id="search-results" role="listbox" aria-label="Results">
            {results.map((it, i) => (
              <li
                key={it.href + i}
                id={`sr-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(it)}
                className={`flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 ${i === active ? 'bg-ink-50' : ''}`}
              >
                {it.type === 'doc' ? (
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ribbon-600" aria-hidden="true" />
                ) : (
                  <LayoutGrid className="mt-0.5 h-4 w-4 shrink-0 text-ink-700" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-medium">{it.title}</span>
                  <span className="block truncate text-xs text-muted">
                    {it.section}
                    {it.size ? ` · PDF ${it.size}` : ''}
                  </span>
                </span>
                {i === active && <CornerDownLeft className="mt-1 h-4 w-4 text-muted" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-muted">
          <span>↑↓ to move · Enter to open · Esc to close</span>
          <span>{failed ? 'Search unavailable' : items.length ? `${items.length} items indexed` : 'Loading…'}</span>
        </div>
      </div>
    </div>
  );
}
