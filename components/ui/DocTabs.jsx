'use client';

import { useState } from 'react';
import { AlertTriangle, FileText } from 'lucide-react';
import DocumentRow from './DocumentRow';

const size = (b) => (b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(b > 10 * 1048576 ? 0 : 1)} MB`);

/**
 * Documents split into tabs (e.g. Diploma / B.Tech / M.Tech), listed under
 * year headings, newest first. Tabs wrap on small screens, never scroll sideways.
 * tabs = [{ key, label, docs: [{ title, href, bytes, broken, year, group? }] }]
 */
export default function DocTabs({ tabs, label = 'Choose a programme', layout = 'list' }) {
  const [active, setActive] = useState(tabs[0]?.key);
  const tab = tabs.find((t) => t.key === active) || tabs[0];
  if (!tab) return null;

  // Group by explicit `group`, else by academic year; newest first.
  const groups = new Map();
  for (const d of tab.docs) {
    const g = d.group || d.year || 'Other';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(d);
  }
  const ordered = [...groups.entries()].sort((a, b) => (a[0] === 'Other' ? 1 : b[0] === 'Other' ? -1 : b[0].localeCompare(a[0])));

  return (
    <div>
      {tabs.length > 1 && (
        <div role="group" aria-label={label} className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={t.key === tab.key}
              onClick={() => setActive(t.key)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${t.key === tab.key ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-surface hover:border-ink-700'}`}
            >
              {t.label} <span className={t.key === tab.key ? 'text-ink-200' : 'text-muted'}>{t.docs.length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 grid gap-4">
        {ordered.map(([g, docs]) => (
          <div key={g} className="rounded-sm border border-line bg-surface">
            <p className="title-block border-b border-line px-4 py-2.5 text-muted">{g === 'Other' ? 'Earlier' : g}</p>
            {layout === 'grid' ? (
              <ul className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3">
                {docs.map((d) => (
                  <li key={d.href + d.title}>
                    {d.broken ? (
                      <span className="flex h-full items-start gap-2.5 rounded-sm border border-dashed border-line p-3 text-sm text-muted">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {d.title} · file unavailable
                      </span>
                    ) : (
                      <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start gap-2.5 rounded-sm border border-line p-3 hover:border-ink-700">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ribbon-600" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold leading-snug group-hover:underline">{d.title}</span>
                          <span className="mt-0.5 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                            PDF{d.bytes ? ` · ${size(d.bytes)}` : ''}
                            {d.bytes > 15 * 1048576 && <AlertTriangle className="h-3 w-3 text-accent" aria-label="Large file" />}
                          </span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="px-4">
                {docs.map((d) => (
                  <DocumentRow key={d.href + d.title} doc={d} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
