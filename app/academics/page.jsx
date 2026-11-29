import Image from 'next/image';
import { Building2, CalendarDays, ChevronDown, ClipboardList, Factory, FileText, Flag, Lightbulb, MessageSquareText, PenLine, Send } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import DocTabs from '@/components/ui/DocTabs';
import { Segs } from '@/components/ui/LegacyContent';
import { PAGES } from '@/content/pages';
import { formatBytes } from '@/lib/content';
import { getAcademics } from '@/lib/academics';

export const metadata = {
  title: 'Academics',
  description: 'Academic calendars, the central library, AMReddy Innovation Foundation, MoUs, Board of Studies, Academic Council and the feedback system at A.M. Reddy College, Narasaraopet.',
  alternates: { canonical: '/academics' },
};

const KIND_STYLE = {
  exam: 'border-ribbon-600 bg-ribbon-600',
  break: 'border-gold-500 bg-gold-500',
  start: 'border-leaf-600 bg-leaf-600',
  class: 'border-ink-700 bg-surface',
};

const FEEDBACK_ICONS = [ClipboardList, MessageSquareText, PenLine, Send];

export default function AcademicsPage() {
  const a = getAcademics();
  const { calendar, library, amrif, collaborations, bos, council, feedback } = a;
  const mouCount = collaborations.academic.length + collaborations.industry.length;

  const heroAside = (
    <dl className="cut-corner-sm grid grid-cols-3 gap-3 border border-white/15 bg-white/5 p-5 text-center">
      {[
        [library.stats[0]?.value, 'Library books'],
        [mouCount, 'MoUs'],
        [council.meetings.length, 'Council meetings'],
      ]
        .filter(([v]) => v)
        .map(([v, l]) => (
          <div key={l}>
            <dt className="text-xs text-ink-200">{l}</dt>
            <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{v}</dd>
          </div>
        ))}
    </dl>
  );

  const custom = {
    /* ------------------------------------------------------------ calendars */
    calendars: (
      <div className="grid gap-8">
        {calendar.semesters.length > 0 && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="title-block text-accent">{calendar.batch || 'Latest calendar'}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{calendar.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-3 text-xs text-muted" aria-label="Key">
                {[
                  ['start', 'Start'],
                  ['class', 'Classes'],
                  ['exam', 'Exams'],
                  ['break', 'Break'],
                ].map(([k, l]) => (
                  <li key={k} className="flex items-center gap-1.5">
                    <span className={`h-2.5 w-2.5 rounded-full border-2 ${KIND_STYLE[k]}`} aria-hidden="true" /> {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {calendar.semesters.map((s) => (
                <section key={s.title} className="rounded-sm border border-line bg-surface p-5">
                  <h4 className="flex items-center gap-2 font-display text-lg font-bold">
                    <CalendarDays className="h-5 w-5 text-accent" aria-hidden="true" /> {s.title}
                  </h4>
                  <ol className="relative mt-4 grid gap-4 border-l-2 border-line pl-5">
                    {s.rows.map((r, i) => (
                      <li key={i} className="relative">
                        <span className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 ${KIND_STYLE[r.kind]}`} aria-hidden="true" />
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className={`font-semibold leading-snug ${r.kind === 'exam' ? 'text-accent' : ''}`}>{r.what}</p>
                          {r.duration && <p className="font-mono text-xs text-muted">{r.duration}</p>}
                        </div>
                        <p className="text-sm text-muted">{r.to ? `${r.from} – ${r.to}` : r.from}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </div>
        )}
        {calendar.groups.length > 0 && (
          <div>
            <h3 className="font-display text-xl font-bold">Calendar PDFs</h3>
            <p className="mb-4 mt-1 text-sm text-muted">Full academic calendars by programme and year.</p>
            <DocTabs tabs={calendar.groups} />
          </div>
        )}
      </div>
    ),

    /* ------------------------------------------------------------ library */
    library: (
      <div className="grid gap-6">
        {library.photos.length > 0 && (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2">
            {library.photos.slice(0, 5).map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-sm bg-ink-100 ${i === 0 ? 'col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'}`}>
                <Image src={src} alt={`AMRN central library, photo ${i + 1}`} fill sizes={i === 0 ? '(min-width: 768px) 460px, 100vw' : '(min-width: 768px) 230px, 50vw'} className="object-cover" />
              </div>
            ))}
          </div>
        )}
        {library.stats.length > 0 && (
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
            {library.stats.map((s) => (
              <div key={s.label} className="rounded-sm border border-line bg-surface p-4">
                <dt className="title-block text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{s.value}</dd>
                {s.note && <dd className="mt-0.5 text-xs text-muted">{s.note}</dd>}
              </div>
            ))}
          </dl>
        )}
        <div className="grid gap-4 md:grid-cols-5">
          {library.quote && (
            <blockquote className="cut-corner bp-grid-dark p-6 text-white md:col-span-2">
              <p className="font-display text-lg font-bold leading-snug">“{library.quote}”</p>
            </blockquote>
          )}
          <p className={`leading-relaxed text-muted ${library.quote ? 'md:col-span-3' : 'md:col-span-5'}`}>{library.summary}</p>
        </div>
      </div>
    ),

    /* ------------------------------------------------------------ AMRIF */
    incubation: (
      <div className="grid gap-6">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gold-500 text-ink-900">
            <Lightbulb className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="max-w-3xl">
            <p className="title-block text-accent">AMReddy Innovation Foundation (AMRIF)</p>
            {amrif.about[0] && (
              <p className="mt-2 text-lg leading-relaxed">
                <Segs segs={amrif.about[0]} />
              </p>
            )}
            {amrif.about.length > 1 && (
              <details className="group mt-3">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read more</span>
                  <span className="hidden group-open:inline">Show less</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {amrif.about.slice(1).map((p, i) => (
                    <p key={i}>
                      <Segs segs={p} />
                    </p>
                  ))}
                </div>
              </details>
            )}
          </div>
        </div>
        {amrif.vision && (
          <blockquote className="cut-corner bp-grid-dark p-6 text-white sm:p-8">
            <p className="title-block text-gold-500">Vision</p>
            <p className="mt-3 font-display text-lg font-bold leading-snug sm:text-xl">
              <Segs segs={amrif.vision.map((s) => ({ ...s, strong: false }))} />
            </p>
          </blockquote>
        )}
        {amrif.missions.length > 0 && (
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amrif.missions.map((m, i) => (
              <li key={i} className="rounded-sm border border-line bg-surface p-4">
                <p className="flex items-baseline gap-2">
                  <span className="font-mono text-sm font-bold text-ribbon-600">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-semibold">{m.label}</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  <Segs segs={m.segs} />
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    ),

    /* ------------------------------------------------------------ MoUs */
    collaborations: (
      <div className="grid gap-8">
        {[
          ['Industry partners', Factory, collaborations.industry],
          ['Academic partners', Building2, collaborations.academic],
        ].map(
          ([title, Icon, list]) =>
            list.length > 0 && (
              <div key={title}>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" /> {title}
                  <span className="rounded-full bg-ink-50 px-2.5 py-0.5 font-mono text-xs text-ink-700">{list.length}</span>
                </h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((d) => (
                    <li key={d.href}>
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full items-center gap-3 rounded-sm border border-line bg-surface p-3 transition-colors hover:border-ink-700"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink-900 font-display text-sm font-bold text-gold-500" aria-hidden="true">
                          {d.title
                            .replace(/[^A-Za-z ]/g, ' ')
                            .split(/\s+/)
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((w) => w[0].toUpperCase())
                            .join('')}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold leading-snug">{d.title}</span>
                          <span className="mt-0.5 flex items-center gap-1 text-xs text-muted group-hover:text-accent">
                            <FileText className="h-3 w-3" aria-hidden="true" /> View MoU{d.bytes ? ` · ${formatBytes(d.bytes)}` : ''}
                            <span className="sr-only"> (PDF, opens in a new tab)</span>
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )
        )}
      </div>
    ),

    /* ------------------------------------------------------------ BoS */
    'board-of-studies': (
      <div>
        <p className="mb-4 max-w-3xl text-muted">Each department&apos;s Board of Studies approves its syllabus and course structure every year. Minutes by programme and year:</p>
        <DocTabs tabs={bos} layout="grid" />
      </div>
    ),

    /* ------------------------------------------------------------ council */
    'academic-council': (
      <div className="grid gap-6">
        {council.objectives.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {council.objectives.map((o, i) => (
              <li key={i} className={`flex gap-3 rounded-sm border border-line bg-surface p-4 ${council.objectives.length % 3 === 1 && i === council.objectives.length - 1 ? 'lg:col-span-3' : ''}`}>
                <Flag className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  {o.label && <span className="block font-semibold leading-snug">{o.label}</span>}
                  <span className="mt-0.5 block text-sm text-muted">
                    <Segs segs={o.segs} />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {council.meetings.length > 0 && (
          <div>
            <h3 className="font-display text-lg font-bold">Council meetings</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {council.meetings.map((d, i) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-sm border border-line bg-surface p-4 hover:border-ink-700">
                    <span className="font-display text-3xl font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mt-1 font-semibold group-hover:underline">{d.title.replace(/\s*details$/i, ' meeting')}</span>
                    <span className="mt-auto pt-2 text-xs text-muted">Minutes · PDF · {formatBytes(d.bytes)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    ),

    /* ------------------------------------------------------------ feedback */
    feedback: (
      <div>
        <p className="mb-4 max-w-3xl text-muted">Students, parents, alumni and employers give feedback on the curriculum every year. We analyse it, act on it and report to the university.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {feedback.map((g, i) => {
            const Icon = FEEDBACK_ICONS[i % FEEDBACK_ICONS.length];
            return (
              <li key={g.title} className="rounded-sm border border-line bg-surface p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" /> {g.title}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.docs.map((d) => (
                    <li key={d.href}>
                      {d.broken ? (
                        <span className="inline-block rounded-full border border-dashed border-line px-3 py-1 text-xs text-muted">{d.title} · unavailable</span>
                      ) : (
                        <a href={d.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-ink-700 hover:text-accent">
                          <FileText className="h-3 w-3" aria-hidden="true" /> {d.title}
                          <span className="sr-only"> (PDF, opens in a new tab)</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    ),
  };

  return <SectionedPage page={PAGES.academics} custom={custom} heroAside={heroAside} />;
}

