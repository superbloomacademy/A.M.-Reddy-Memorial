'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUp, MessageCircle, Phone, Send, X } from 'lucide-react';

/**
 * Floating action button (bottom-right, every screen size).
 * Tap to open quick actions: Call, WhatsApp, Enquire. A back-to-top button
 * appears once the visitor has scrolled down.
 */
export default function Fab({ phone, whatsapp }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef(null);

  // close on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => rootRef.current && !rootRef.current.contains(e.target) && setOpen(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, []);

  if (pathname === '/enquire') return null; // already on the form

  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello, I would like to know about admissions at A.M. Reddy College.')}`;
  const actions = [
    { label: 'Call admissions', href: `tel:${phone.replace(/\s/g, '')}`, icon: Phone, cls: 'bg-ink-900 text-white' },
    { label: 'WhatsApp us', href: wa, icon: MessageCircle, cls: 'bg-[#1f8f4e] text-white', external: true },
    { label: 'Send an enquiry', href: '/enquire', icon: Send, cls: 'bg-ribbon-600 text-white', internal: true },
  ];

  return (
    <div ref={rootRef} className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6">
      <ul id="fab-actions" hidden={!open} className="flex flex-col items-end gap-2.5">
        {actions.map(({ label, href, icon: Icon, cls, external, internal }) => {
          const inner = (
            <>
              <span className="rounded-md bg-surface px-3 py-1.5 text-sm font-semibold text-fg shadow-lg">{label}</span>
              <span className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg ${cls}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </>
          );
          return (
            <li key={label}>
              {internal ? (
                <Link href={href} className="flex items-center gap-3" onClick={() => setOpen(false)}>
                  {inner}
                </Link>
              ) : (
                <a href={href} className="flex items-center gap-3" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-3">
        {showTop && !open && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-fg shadow-lg hover:border-ink-700"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="fab-actions"
          aria-label={open ? 'Close quick actions' : 'Contact admissions: call, WhatsApp or enquire'}
          className={`flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_10px_30px_-8px_rgba(200,16,46,.6)] transition-transform hover:scale-105 ${open ? 'bg-ink-900' : 'bg-ribbon-600'}`}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
