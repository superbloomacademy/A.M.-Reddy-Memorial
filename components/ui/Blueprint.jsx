import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

/** Section header with a drawing title-block label: "§ 02 — PROGRAMS". */
export function SectionHeader({ index, label, title, intro, align = 'left', invert = false, action }) {
  return (
    <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${align === 'center' ? 'items-center text-center md:flex-col md:items-center' : ''}`}>
      <div className={align === 'center' ? 'max-w-3xl' : 'max-w-3xl'}>
        <p className={`title-block ${invert ? 'text-gold-500' : 'text-accent'}`}>
          § {String(index).padStart(2, '0')} — {label}
        </p>
        <h2 className={`mt-3 text-3xl font-bold sm:text-4xl lg:text-[2.75rem] ${invert ? 'text-white' : 'text-fg'}`}>{title}</h2>
        {intro && <p className={`mt-4 text-lg ${invert ? 'text-ink-200' : 'text-muted'}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function ArrowLink({ href, children, className = '', invert = false }) {
  return (
    <Link
      href={href}
      className={`tap group inline-flex items-center gap-2 font-semibold ${invert ? 'text-gold-300' : 'text-accent'} ${className}`}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function Button({ href, children, variant = 'primary', className = '', ...rest }) {
  const styles = {
    primary: 'bg-ribbon-600 text-white hover:bg-ribbon-700',
    ink: 'bg-ink-900 text-white hover:bg-ink-700',
    outline: 'border border-ink-700 text-fg hover:bg-ink-50',
    ghostLight: 'border border-white/40 text-white hover:border-gold-500 hover:text-gold-300',
  }[variant];
  const cls = `btn inline-flex h-12 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold transition-colors ${styles} ${className}`;
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** Animated dimension line: |←— 14.5 acres —→| */
export function Dimension({ value, label, invert = false }) {
  return (
    <div>
      <p className={`font-display text-4xl font-bold tracking-tight sm:text-5xl ${invert ? 'text-white' : 'text-fg'}`}>{value}</p>
      <div className="dim mt-3" aria-hidden="true">
        <span />
      </div>
      <p className={`title-block mt-3 ${invert ? 'text-ink-200' : 'text-muted'}`}>{label}</p>
    </div>
  );
}

export function Breadcrumbs({ items, invert = true }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-sm ${invert ? 'text-ink-200' : 'text-muted'}`}>
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            {i === items.length - 1 ? (
              <span aria-current="page" className={invert ? 'text-white' : 'text-fg'}>
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className="tap hover:underline">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark blueprint hero used on inner pages. */
export function PageHero({ crumbs, eyebrow, title, intro, children, sheet }) {
  return (
    <section className="bp-grid-dark relative overflow-hidden text-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-14 pt-8 lg:px-8 lg:pb-20 lg:pt-10">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {eyebrow && <p className="title-block text-gold-500">{eyebrow}</p>}
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl lg:text-6xl">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-lg text-ink-200">{intro}</p>}
          </div>
          {children && <div className="lg:col-span-4">{children}</div>}
        </div>
      </div>
      {/* Drawing title block in the corner */}
      <div className="pointer-events-none absolute bottom-0 right-0 hidden border-l border-t border-white/15 font-mono text-[10px] uppercase tracking-widest text-ink-200 md:block">
        <div className="grid grid-cols-2">
          <span className="border-b border-r border-white/15 px-3 py-1.5">AMRN</span>
          <span className="border-b border-white/15 px-3 py-1.5">Est. 2007</span>
          <span className="border-r border-white/15 px-3 py-1.5">Sheet</span>
          <span className="px-3 py-1.5">{sheet || 'Narasaraopet'}</span>
        </div>
      </div>
    </section>
  );
}
