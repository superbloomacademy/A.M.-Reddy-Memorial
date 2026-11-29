'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ClipboardCheck, Clock, FileText, GraduationCap, Plus, Search, Send, X } from 'lucide-react';
import DeptIcon from './DeptIcon';

/**
 * Course finder for /courses. Level cards act as the filter (and carry the
 * #diploma / #btech / #mtech anchors old links point to); every course is a
 * card, so nothing scrolls sideways on a phone. Tick "Compare" on up to three.
 *
 * levels = [{ key, label, duration, entrance, eligibility, blurb, count }]
 * rows   = [{ id, name, levelKey, level, dept, intake, duration, entrance, syllabusHref, deptShort }]
 */
export default function CourseExplorer({ levels, rows }) {
  const [level, setLevel] = useState('all');
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState([]);

  // /courses#btech (old "programs/btech" links) opens with that level chosen.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (levels.some((l) => l.key === h)) setLevel(h);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [levels]);

  const term = q.trim().toLowerCase();
  const shown = useMemo(
    () => rows.filter((r) => (level === 'all' || r.levelKey === level) && (!term || `${r.name} ${r.deptShort || ''}`.toLowerCase().includes(term))),
    [rows, level, term]
  );
  const groups = levels.map((l) => ({ ...l, items: shown.filter((r) => r.levelKey === l.key) })).filter((g) => g.items.length);
  const current = levels.find((l) => l.key === level);
  const compare = rows.filter((r) => picked.includes(r.id));
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((k) => k !== id) : p.length >= 3 ? p : [...p, id]));

  return (
    <div>
      {/* 1. Choose a level */}
      <div role="group" aria-label="Choose a level" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <LevelCard active={level === 'all'} onClick={() => setLevel('all')} title="All courses" meta={`${rows.length} courses`} />
        {levels.map((l) => (
          <LevelCard key={l.key} id={l.key} active={level === l.key} onClick={() => setLevel(l.key)} title={l.label} meta={`${l.count} courses · ${l.duration}`} />
        ))}
      </div>

      {/* 2. What that level means */}
      {current && (
        <div className="mt-4 rounded-sm border border-line bg-surface p-5">
          <p className="text-muted">{current.blurb}</p>
          <dl className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-3">
            {[
              [Clock, 'Duration', current.duration],
              [ClipboardCheck, 'Entrance', current.entrance],
              [GraduationCap, 'Eligibility', current.eligibility],
            ].map(([Icon, k, v]) => (
              <div key={k}>
                <dt className="title-block flex items-center gap-2 text-muted">
                  <Icon className="h-4 w-4 text-ribbon-600" aria-hidden="true" /> {k}
                </dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* 3. Search */}
      <label className="relative mt-6 block">
        <span className="sr-only">Search courses</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a branch, e.g. AI, Civil, ECE"
          className="h-12 w-full rounded-md border border-line bg-surface pl-10 pr-3 outline-none focus:border-ink-700"
        />
      </label>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {rows.length} courses. Tap <strong className="font-semibold text-fg">Compare</strong> on up to three to see them side by side.
      </p>

      {/* 4. Results */}
      {groups.map((g) => (
        <div key={g.key} className="mt-8">
          {level === 'all' && (
            <h3 className="mb-3 flex items-baseline justify-between gap-3 border-b border-line pb-2">
              <span className="font-display text-xl font-bold">{g.label}</span>
              <span className="text-sm text-muted">{g.duration} · {g.entrance}</span>
            </h3>
          )}
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.items.map((r) => (
              <CourseCard key={r.id} r={r} on={picked.includes(r.id)} full={picked.length >= 3} onToggle={() => toggle(r.id)} />
            ))}
          </ul>
        </div>
      ))}
      {shown.length === 0 && (
        <div className="mt-8 rounded-sm border border-dashed border-line p-8 text-center text-muted">
          No course matches “{q}”.{' '}
          <button type="button" className="font-semibold text-accent underline" onClick={() => { setQ(''); setLevel('all'); }}>
            Show all courses
          </button>
        </div>
      )}

      {/* 5. Comparison */}
      {compare.length > 0 && (
        <section id="compare" aria-label="Comparison" className="mt-10 scroll-mt-32">
          <div className="flex items-center justify-between gap-3">
            <p className="title-block text-accent">Comparing {compare.length} of 3</p>
            <button type="button" onClick={() => setPicked([])} className="text-sm font-semibold text-muted hover:text-fg">
              Clear
            </button>
          </div>
          <div className={`mt-3 grid gap-3 ${compare.length > 1 ? 'sm:grid-cols-2' : ''} ${compare.length > 2 ? 'lg:grid-cols-3' : ''}`}>
            {compare.map((r) => (
              <div key={r.id} className="cut-corner-sm border border-ink-700 bg-surface p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{r.level}</p>
                    <p className="mt-1 font-display text-lg font-bold leading-snug">{r.name}</p>
                  </div>
                  <button type="button" onClick={() => toggle(r.id)} aria-label={`Remove ${r.name} (${r.level}) from comparison`} className="tap rounded p-1 text-muted hover:text-fg">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <dl className="mt-3 divide-y divide-line text-sm">
                  {[
                    ['Duration', r.duration],
                    ['Seats', r.intake ?? 'Ask admissions'],
                    ['Entrance', r.entrance],
                    ['Department', r.deptShort],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 py-2">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sticky reminder on phones while a comparison is being built */}
      {compare.length > 0 && (
        <a href="#compare" className="fixed inset-x-4 bottom-20 z-30 flex items-center justify-between rounded-md bg-ink-900 px-4 py-3 text-sm font-semibold text-white shadow-lg md:hidden">
          <span>{compare.length} selected to compare</span>
          <span className="flex items-center gap-1 text-gold-300">
            View <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      )}
    </div>
  );
}

function LevelCard({ id, active, onClick, title, meta }) {
  return (
    <button
      id={id}
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`scroll-mt-32 rounded-sm border p-4 text-left transition-colors ${active ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-surface hover:border-ink-700'}`}
    >
      <span className="block font-display text-lg font-bold">{title}</span>
      <span className={`mt-1 block text-xs ${active ? 'text-ink-200' : 'text-muted'}`}>{meta}</span>
    </button>
  );
}

function CourseCard({ r, on, full, onToggle }) {
  return (
    <li className={`flex flex-col rounded-sm border bg-surface transition-colors ${on ? 'border-ribbon-600' : 'border-line'}`}>
      <div className="flex items-start gap-3 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink-50 text-ink-700">
          <DeptIcon slug={r.dept} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <Link href={`/courses/${r.dept}`} className="font-display text-[17px] font-bold leading-snug hover:text-accent hover:underline">
            {r.name}
          </Link>
          <p className="mt-1 text-sm text-muted">
            {r.level} · {r.duration} · {r.intake ? `${r.intake} seats` : 'Seats: ask us'}
          </p>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-sm font-semibold">
        <Link href={`/courses/${r.dept}`} className="tap inline-flex items-center gap-1 text-accent hover:underline">
          Department <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        {r.syllabusHref && (
          <a href={r.syllabusHref} target="_blank" rel="noopener noreferrer" className="tap inline-flex items-center gap-1 text-accent hover:underline">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Syllabus
          </a>
        )}
        <Link href={`/enquire?branch=${encodeURIComponent(r.name)}`} className="tap inline-flex items-center gap-1 text-accent hover:underline">
          <Send className="h-3.5 w-3.5" aria-hidden="true" /> Enquire
        </Link>
        <button
          type="button"
          onClick={onToggle}
          disabled={!on && full}
          aria-pressed={on}
          aria-label={`${on ? 'Remove' : 'Add'} ${r.name} (${r.level}) ${on ? 'from' : 'to'} comparison`}
          className={`tap ml-auto inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs disabled:opacity-40 ${on ? 'border-ribbon-600 bg-ribbon-600 text-white' : 'border-line text-fg hover:border-ink-700'}`}
        >
          {on ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />} Compare
        </button>
      </div>
    </li>
  );
}
