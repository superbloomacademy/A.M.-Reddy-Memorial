'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Cpu, Images, PartyPopper, X } from 'lucide-react';

const FILTERS = [
  ['all', 'All events'],
  ['Celebration', 'Celebrations'],
  ['Technical', 'Technical'],
];

/**
 * Event cards; each opens a dialog with the story and a photo viewer.
 * /campus-life#event-<id> opens that event directly (links from the home page).
 * events = [{ id, kind, title, date: { label }, excerpt, photos: [{ src, alt }], story: ReactNode }]
 */
export default function EventGallery({ events }) {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [photo, setPhoto] = useState(0);
  const dialog = useRef(null);
  const event = events.find((e) => e.id === openId);
  const shown = events.filter((e) => filter === 'all' || e.kind === filter);

  const open = useCallback((id) => {
    setOpenId(id);
    setPhoto(0);
  }, []);
  const close = () => dialog.current?.close();

  // Open from the URL hash, and keep the hash in sync so an event can be shared.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (events.some((e) => e.id === id)) open(id);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [events, open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (event && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
      history.replaceState(null, '', `#${event.id}`);
    }
  }, [event]);

  const onClose = () => {
    document.documentElement.style.overflow = '';
    const id = openId;
    setOpenId(null);
    history.replaceState(null, '', '#events');
    document.getElementById(id)?.focus();
  };

  const count = event?.photos.length || 0;
  const step = (n) => setPhoto((p) => (p + n + count) % count);
  const onKey = (e) => {
    if (!count) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <div id="celebrations" className="scroll-mt-32">
      <div role="group" aria-label="Filter events" className="flex flex-wrap gap-2">
        {FILTERS.map(([k, label]) => {
          const n = k === 'all' ? events.length : events.filter((e) => e.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={filter === k}
              onClick={() => setFilter(k)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === k ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-surface hover:border-ink-700'}`}
            >
              {label} <span className={filter === k ? 'text-ink-200' : 'text-muted'}>{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((e) => {
          const Icon = e.kind === 'Technical' ? Cpu : PartyPopper;
          return (
            <li key={e.id}>
              <button
                id={e.id}
                type="button"
                onClick={() => open(e.id)}
                className="group flex h-full w-full scroll-mt-32 flex-col overflow-hidden rounded-sm border border-line bg-surface text-left transition-colors hover:border-ink-700"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-ink-100">
                  {e.photos[0] ? (
                    <Image src={e.photos[0].src} alt="" fill sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <span className="bp-grid-dark flex h-full items-center justify-center text-gold-500">
                      <Icon className="h-10 w-10" aria-hidden="true" strokeWidth={1.5} />
                    </span>
                  )}
                  <span className="absolute left-3 top-3 rounded-sm bg-ink-950/80 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-300">{e.kind}</span>
                  {e.photos.length > 1 && (
                    <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-sm bg-ink-950/80 px-2 py-1 text-xs font-semibold text-white">
                      <Images className="h-3.5 w-3.5" aria-hidden="true" /> {e.photos.length} photos
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-4">
                  {e.date.label && (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {e.date.label}
                    </span>
                  )}
                  <span className="mt-1 font-display text-lg font-bold leading-snug group-hover:text-accent">{e.title}</span>
                  {e.excerpt && <span className="mt-2 line-clamp-2 text-sm text-muted">{e.excerpt}</span>}
                  <span className="mt-auto pt-3 text-sm font-semibold text-accent">{e.photos.length > 1 ? 'See the story & photos' : 'Read more'} →</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onClose={onClose}
        onKeyDown={onKey}
        onClick={(e) => e.target === dialog.current && close()}
        aria-labelledby="event-title"
        className="m-0 h-full max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-ink-950/80 sm:m-auto sm:h-auto sm:max-h-[92vh] sm:w-[min(960px,94vw)] sm:rounded-sm"
      >
        {event && (
          <div className="flex h-full flex-col">
            <header className="flex items-start justify-between gap-4 border-b border-line bg-surface p-4 sm:p-5">
              <div className="min-w-0">
                <p className="title-block text-accent">
                  {event.kind}
                  {event.date.label && ` · ${event.date.label}`}
                </p>
                <h3 id="event-title" className="mt-1 font-display text-xl font-bold leading-tight sm:text-2xl">
                  {event.title}
                </h3>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="tap shrink-0 rounded-md border border-line p-2 hover:border-ink-700">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {count > 0 && (
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink-950 sm:aspect-[16/9]">
                    <Image key={event.photos[photo].src} src={event.photos[photo].src} alt={`${event.photos[photo].alt}, photo ${photo + 1} of ${count}`} fill sizes="(min-width: 640px) 900px, 100vw" className="object-contain" />
                    {count > 1 && (
                      <>
                        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-ink-950/70 p-2 text-white hover:bg-ink-950">
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-ink-950/70 p-2 text-white hover:bg-ink-950">
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <span className="absolute bottom-2 right-2 rounded-sm bg-ink-950/70 px-2 py-1 font-mono text-xs text-white" aria-live="polite">
                          {photo + 1} / {count}
                        </span>
                      </>
                    )}
                  </div>
                  {count > 1 && (
                    <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
                      {event.photos.map((p, i) => (
                        <li key={p.src}>
                          <button
                            type="button"
                            onClick={() => setPhoto(i)}
                            aria-label={`Show photo ${i + 1}`}
                            aria-current={i === photo}
                            className={`relative block aspect-square w-full overflow-hidden rounded-sm border-2 ${i === photo ? 'border-ribbon-600' : 'border-transparent opacity-70 hover:opacity-100'}`}
                          >
                            <Image src={p.src} alt="" fill sizes="96px" className="object-cover" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </figure>
              )}
              {event.story && <div className="mt-5 max-w-3xl space-y-3 leading-relaxed text-muted">{event.story}</div>}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
