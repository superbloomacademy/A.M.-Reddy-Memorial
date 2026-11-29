'use client';

import { useId, useRef, useState } from 'react';

/** Accessible tabs (WAI-ARIA pattern, arrow-key navigation). `tabs` = [{ label, content }] */
export default function Tabs({ tabs, sticky = true }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef([]);

  const onKey = (e) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (active + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (active - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n !== null) {
      e.preventDefault();
      setActive(n);
      refs.current[n]?.focus();
    }
  };

  return (
    <div>
      <div className={`${sticky ? 'sticky top-[68px] z-20 lg:top-[76px]' : ''} -mx-4 border-b border-line bg-bg/95 px-4 backdrop-blur sm:mx-0 sm:px-0`}>
        <div role="tablist" aria-label="Sections" className="flex flex-wrap gap-x-1" onKeyDown={onKey}>
          {tabs.map((t, i) => (
            <button
              key={t.label}
              ref={(el) => (refs.current[i] = el)}
              role="tab"
              type="button"
              id={`${id}-t${i}`}
              aria-selected={active === i}
              aria-controls={`${id}-p${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative whitespace-nowrap px-4 py-3.5 text-[15px] font-semibold transition-colors ${active === i ? 'text-fg' : 'text-muted hover:text-fg'}`}
            >
              {t.label}
              {active === i && <span className="absolute inset-x-3 -bottom-px h-[3px] bg-ribbon-600" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={active !== i} tabIndex={0} className="pt-8 outline-none">
          {t.content}
        </div>
      ))}
    </div>
  );
}
