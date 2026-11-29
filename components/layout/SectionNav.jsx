'use client';

import { useEffect, useState } from 'react';

/** Open the collapsed section a #hash points at, then scroll to it. */
function openFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const details = el.querySelector(':scope > details') || el.closest('details');
  if (details && !details.open) {
    details.open = true;
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }
}

/**
 * "On this page" list for a sectioned page. A sidebar on desktop and
 * wrapping chips on phones (never a sideways-scrolling row); highlights the
 * section being read.
 */
export default function SectionNav({ sections, variant = 'side' }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener('hashchange', openFromHash);
      io.disconnect();
    };
  }, [sections]);

  if (variant === 'chips') {
    return (
      <nav aria-label="On this page" className="mb-8 lg:hidden">
        <p className="title-block mb-2 text-muted">On this page</p>
        <ul className="flex flex-wrap gap-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium hover:border-ink-700">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <p className="title-block text-muted">On this page</p>
      <ul className="mt-3 space-y-0.5 border-l border-line">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-3 text-[15px] transition-colors ${
                active === s.id ? 'border-ribbon-600 font-semibold text-fg' : 'border-transparent text-muted hover:border-ink-700 hover:text-fg'
              }`}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
