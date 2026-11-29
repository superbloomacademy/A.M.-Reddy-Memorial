import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Code2,
  FlaskConical,
  GraduationCap,
  Library,
  Mail,
  MonitorCog,
  Phone,
  Quote,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { Segs } from '@/components/ui/LegacyContent';
import DeptIcon from '@/components/ui/DeptIcon';

/* ------------------------------------------------------------------ helpers */

const plain = (segs) => segs.map((s) => s.text).join('');
const trimColon = (segs) => segs.map((s, i) => (i === segs.length - 1 ? { ...s, text: s.text.replace(/:\s*$/, '.') } : s));

function iconFor(title) {
  const t = title.toLowerCase();
  if (/simulation|design lab|software/.test(t)) return MonitorCog;
  if (/library/.test(t)) return Library;
  if (/lab/.test(t)) return FlaskConical;
  if (/infrastructure|facilit/.test(t)) return Building2;
  if (/academic/.test(t)) return GraduationCap;
  if (/faculty/.test(t)) return Users;
  if (/industry|professional|engagement/.test(t)) return Briefcase;
  if (/pride|achievement/.test(t)) return Trophy;
  if (/publication|paper|journal|book|article|conference/.test(t)) return BookOpen;
  if (/experience|teaching|administrative/.test(t)) return Briefcase;
  if (/research|mentorship|innovation/.test(t)) return Sparkles;
  if (/workshop|fdp|seminar|programme|development/.test(t)) return CalendarDays;
  return Award;
}

/** Short heading: "Faculty Strength – Civil Engineering" → "Faculty strength". */
function tidy(title) {
  const t = title.split(/\s+[–-]\s+/)[0].replace(/^Department\s+/i, '');
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase().replace(/\b(cad|cam|fea|cfd|gis|fdps?|ugc|aicte|iot|vlsi|ece|eee|cse)\b/g, (m) => m.toUpperCase());
}

function Checklist({ items, dense = false }) {
  return (
    <ul className={`grid ${dense ? 'gap-2' : 'gap-2.5'}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed">
          <Check className="mt-1 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
          <span className="min-w-0">
            {it.label && <strong className="font-semibold text-fg">{it.label}: </strong>}
            <span className="text-muted">
              <Segs segs={it.segs} />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function ItemList({ list, start, numbered }) {
  return numbered ? (
      <ol className="grid gap-3" start={start + 1}>
        {list.map((it, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed">
            <span className="mt-0.5 w-6 shrink-0 font-mono text-xs font-bold text-accent">{String(start + i + 1).padStart(2, '0')}</span>
            <span className="min-w-0 text-muted">
              {it.label && <strong className="font-semibold text-fg">{it.label} </strong>}
              <Segs segs={it.segs} />
            </span>
          </li>
        ))}
      </ol>
    ) : (
      <Checklist items={list} dense />
    );
}

/** Paragraphs and checklists in their original order. */
function Parts({ parts }) {
  return parts.map((p, i) =>
    p.type === 'p' ? (
      <p key={i} className="text-[15px] leading-relaxed text-muted">
        <Segs segs={p.segs} />
      </p>
    ) : (
      <Checklist key={i} items={p.items} />
    )
  );
}

/** Shows the first `limit` items; the rest open with "Show N more". */
function LongList({ items, limit = 4, numbered = false }) {
  const head = items.slice(0, limit);
  const tail = items.slice(limit);
  return (
    <>
      <ItemList list={head} start={0} numbered={numbered} />
      {tail.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {tail.length} more</span>
            <span className="hidden group-open:inline">Show less</span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="mt-3">
            <ItemList list={tail} start={limit} numbered={numbered} />
          </div>
        </details>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ About */

export function AboutDept({ c, seats, courses }) {
  const stats = [
    c.established && { value: c.established, label: 'Established' },
    seats > 0 && { value: String(seats), label: 'Seats a year' },
    courses > 0 && { value: String(courses), label: courses === 1 ? 'Course' : 'Courses' },
    ...c.stats,
  ]
    .filter(Boolean)
    .slice(0, 6);

  return (
    <div className="grid gap-8">
      {stats.length > 0 && (
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-sm border border-line bg-surface p-4">
              <dt className="title-block text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-3xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {c.lead.length > 0 && (
        <div className="max-w-3xl space-y-4">
          <p className="text-lg leading-relaxed text-fg sm:text-xl">
            <Segs segs={c.lead[0]} />
          </p>
          {c.paragraphs.length > 0 && (
            <details className="group">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Read more about the department</span>
                <span className="hidden group-open:inline">Show less</span>
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {c.paragraphs.map((p, i) => (
                  <p key={i}>
                    <Segs segs={p} />
                  </p>
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      {c.points.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {c.points.map((p, i) => (
            <li key={i} className="flex gap-3 rounded-sm border border-line bg-surface p-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-700">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 text-[15px] leading-relaxed">
                {p.label && <strong className="block font-semibold">{p.label}</strong>}
                <span className="text-muted">
                  <Segs segs={p.segs} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Vision & mission */

export function VisionMission({ vision, missions }) {
  return (
    <div className="grid gap-6">
      {vision && (
        <blockquote className="cut-corner bp-grid-dark p-6 text-white sm:p-8">
          <p className="title-block text-gold-500">Vision</p>
          <p className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">
            <Segs segs={vision.map((s) => ({ ...s, strong: false }))} />
          </p>
        </blockquote>
      )}
      {missions.length > 0 && (
        <div>
          <p className="title-block text-accent">Mission</p>
          <ol className="mt-3 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {missions.map((m, i) => (
              <li key={i} className={`flex gap-4 bg-surface p-5 ${missions.length % 2 === 1 && i === missions.length - 1 ? 'sm:col-span-2' : ''}`}>
                <span className="font-mono text-2xl font-bold leading-none text-ribbon-600">M{i + 1}</span>
                <span className="min-w-0 text-[15px] leading-relaxed">
                  <Segs segs={m} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Labs & facilities */

export function Facilities({ groups }) {
  return (
    <div className="grid gap-5">
      {groups.map((g) => {
        const Icon = iconFor(g.title);
        return (
          <section key={g.title} className="rounded-sm border border-line bg-surface p-5">
            <h3 className="flex items-center gap-3 font-display text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink-900 text-gold-500">
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {tidy(g.title)}
              {g.labs && <span className="ml-auto rounded-full bg-ink-50 px-2.5 py-0.5 font-mono text-xs text-ink-700">{g.items.length}</span>}
            </h3>
            {/* Sentences ending in ":" introduce the list; the others describe it afterwards. */}
            {g.paras
              .filter((p) => !g.labs || /:\s*$/.test(plain(p)))
              .map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-muted">
                  <Segs segs={g.labs ? trimColon(p) : p} />
                </p>
              ))}
            {g.labs ? (
              <>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((it, i) => (
                    <li key={i} className="flex items-center gap-2.5 rounded-sm border border-line bg-bg px-3 py-2.5 text-sm font-medium">
                      <FlaskConical className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="min-w-0">
                        <Segs segs={it.segs} />
                      </span>
                    </li>
                  ))}
                </ul>
                {g.paras
                  .filter((p) => !/:\s*$/.test(plain(p)))
                  .map((p, i) => (
                    <p key={i} className="mt-3 text-sm text-muted">
                      <Segs segs={p} />
                    </p>
                  ))}
              </>
            ) : (
              g.items.length > 0 && (
                <div className="mt-4">
                  <Checklist items={g.items} />
                </div>
              )
            )}
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ Academics, faculty, industry, pride */

export function Topics({ groups }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((g) => {
        const Icon = iconFor(g.title);
        const pride = /pride/i.test(g.title);
        const plainOnes = groups.filter((x) => !/pride/i.test(x.title));
        const lonely = !pride && plainOnes.length % 2 === 1 && plainOnes[plainOnes.length - 1] === g;
        return (
          <section key={g.title} className={`flex flex-col rounded-sm border p-5 ${pride ? 'border-gold-500 bg-gold-500/10 md:col-span-2' : 'border-line bg-surface'} ${lonely ? 'md:col-span-2' : ''}`}>
            <h3 className="flex items-center gap-3 font-display text-lg font-bold">
              <span className={`flex h-9 w-9 items-center justify-center rounded-md ${pride ? 'bg-gold-500 text-ink-900' : 'bg-ribbon-50 text-accent'}`}>
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {tidy(g.title)}
            </h3>
            <div className="mt-4 grid gap-3">
              <Parts parts={g.parts} />
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ Head of department */

export function HodProfile({ hod, name, d, photo }) {
  const [lead, ...more] = hod.profile;
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Identity card */}
      <aside className="lg:col-span-4">
        <div className="overflow-hidden rounded-sm border border-line bg-surface">
          {photo ? (
            <div className="relative aspect-[4/3] bg-ink-100 sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image src={photo} alt={`${name}, Head of ${d.short}`} fill sizes="(min-width: 1024px) 280px, 100vw" className="object-cover object-top" />
            </div>
          ) : (
            <div className="bp-grid-dark flex aspect-[16/10] items-center justify-center text-gold-500">
              <DeptIcon slug={d.slug} className="h-12 w-12" />
            </div>
          )}
          <div className="p-5">
            <p className="font-display text-xl font-bold leading-tight">{name}</p>
            <p className="title-block mt-1 text-accent">Head of Department · {d.short}</p>
            <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-sm">
              {hod.qualification && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Qualification</dt>
                  <dd className="text-right font-semibold">{hod.qualification}</dd>
                </div>
              )}
              {hod.experience && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Experience</dt>
                  <dd className="text-right font-semibold">{hod.experience}</dd>
                </div>
              )}
            </dl>
            {(d.email || d.phone) && (
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 text-sm font-semibold">
                {d.email && (
                  <a href={`mailto:${d.email}`} title={d.email} className="flex h-10 items-center justify-center gap-2 rounded-md border border-line hover:border-ink-700">
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" /> Email
                  </a>
                )}
                {d.phone && (
                  <a href={`tel:+91${d.phone}`} className="flex h-10 items-center justify-center gap-2 rounded-md border border-line hover:border-ink-700">
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" /> Call
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Profile */}
      <div className="grid content-start gap-6 lg:col-span-8">
        {(lead || hod.statement) && (
          <div>
            {lead && (
              <p className="text-lg leading-relaxed">
                <Segs segs={lead} />
              </p>
            )}
            {more.length > 0 && (
              <details className="group mt-3">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read full profile</span>
                  <span className="hidden group-open:inline">Show less</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {more.map((p, i) => (
                    <p key={i}>
                      <Segs segs={p} />
                    </p>
                  ))}
                </div>
              </details>
            )}
            {hod.statement && (
              <blockquote className="mt-4 flex gap-3 border-l-2 border-gold-500 pl-4 italic text-muted">
                <Quote className="mt-1 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                <span>
                  <Segs segs={hod.statement.map((s) => ({ ...s, strong: false }))} />
                </span>
              </blockquote>
            )}
          </div>
        )}

        {hod.education.length > 0 && (
          <section>
            <h3 className="title-block text-muted">Education</h3>
            <ol className="relative mt-4 grid gap-4 border-l-2 border-line pl-6">
              {hod.education.map((e, i) => (
                <li key={i} className="relative">
                  <span className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 ${i === 0 ? 'border-ribbon-600 bg-ribbon-600' : 'border-line bg-bg'}`} aria-hidden="true" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-semibold">{e.degree}</p>
                    {e.year && <p className="font-mono text-sm text-accent">{e.year}</p>}
                  </div>
                  {e.major && <p className="text-sm">{e.major}</p>}
                  {e.place && <p className="text-sm text-muted">{e.place}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}

        {hod.sections.map((s) => {
          const Icon = iconFor(s.title);
          const numbered = /publication|paper|journal|conference|presentation|article|book/i.test(s.title);
          return (
            <section key={s.title} className="rounded-sm border border-line bg-surface p-5">
              <h3 className="flex items-center gap-3 font-display text-lg font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ribbon-50 text-accent">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                {tidy(s.title)}
                {s.items.length > 1 && <span className="ml-auto rounded-full bg-ink-50 px-2.5 py-0.5 font-mono text-xs text-ink-700">{s.items.length}</span>}
              </h3>
              <div className="mt-4 grid gap-3">
                {s.paras.length ? <Parts parts={s.parts} /> : <LongList items={s.items} numbered={numbered} limit={numbered ? 3 : 4} />}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Department links */

export function DepartmentGrid({ departments, levelsFor, current }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {departments
        .filter((x) => x.slug !== current)
        .map((x) => {
          const lv = levelsFor(x.slug);
          return (
            <li key={x.slug}>
              <Link href={`/courses/${x.slug}`} className="group flex h-full items-center gap-4 rounded-sm border border-line bg-surface p-4 transition-colors hover:border-ink-700">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-900 text-gold-500">
                  <DeptIcon slug={x.slug} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">{x.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{lv.length ? lv.join(' · ') : 'First-year foundation courses'}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
    </ul>
  );
}
