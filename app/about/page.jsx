import Image from 'next/image';
import { ChevronDown, Quote } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import { PAGES } from '@/content/pages';
import { college } from '@/content/site';
import { overview, highlights, facilities, vision, missions, leaders, governingBodyIntro, governingBody } from '@/content/about';

export const metadata = {
  title: 'About AMRN',
  description: 'A.M. Reddy Memorial College of Engineering & Technology, Narasaraopet: founded 2007, AICTE approved, affiliated to JNTU Kakinada. Vision, mission, leadership and governing body.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const heroAside = (
    <ul className="cut-corner-sm flex flex-wrap gap-2 border border-white/15 bg-white/5 p-5">
      {college.status.map((s) => (
        <li key={s} className="rounded-sm border border-white/20 px-3 py-1.5 text-sm font-semibold text-white">
          {s}
        </li>
      ))}
    </ul>
  );

  const custom = {
    overview: <Overview />,
    'vision-mission': <VisionMission />,
    leadership: <Leadership />,
    'governing-body': <GoverningBody />,
  };

  return <SectionedPage page={PAGES.about} custom={custom} heroAside={heroAside} />;
}

function Overview() {
  return (
    <div className="grid gap-8 md:grid-cols-5 md:items-start">
      <div className="space-y-4 text-lg leading-relaxed md:col-span-3">
        {overview.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ul className="flex flex-wrap gap-2 pt-2">
          {facilities.map((f) => (
            <li key={f} className="rounded-sm border border-line bg-surface px-3 py-1 text-sm text-muted">
              {f}
            </li>
          ))}
        </ul>
      </div>
      <figure className="cut-corner-sm overflow-hidden border border-line md:col-span-2">
        <Image src="/legacy/assets/img/gallery/gallery1.jpg" alt="A.M. Reddy College campus" width={800} height={600} sizes="(min-width: 768px) 360px, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
      </figure>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:col-span-5 md:grid-cols-4">
        {highlights.map((h) => (
          <div key={h.label} className="bg-surface p-5">
            <dt className="title-block text-muted">{h.label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold">{h.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function VisionMission() {
  return (
    <>
      <blockquote className="cut-corner bp-grid-dark p-6 text-white sm:p-8">
        <p className="title-block text-gold-500">Our vision</p>
        <p className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">{vision}</p>
      </blockquote>
      <p className="title-block mt-8 text-accent">Our mission</p>
      <ol className="mt-3 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
        {missions.map((m, i) => (
          <li key={m.title} className="bg-surface p-5">
            <p className="flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-ribbon-600">M{i + 1}</span>
              <span className="font-display text-lg font-bold">{m.title}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{m.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

function Leadership() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {leaders.map((l) => (
        <li key={l.id} className="flex flex-col rounded-sm border border-line bg-surface">
          <div className="flex items-center gap-4 p-5">
            <Avatar person={l} />
            <div className="min-w-0">
              <p className="font-display text-lg font-bold leading-tight">{l.name}</p>
              <p className="title-block mt-1 text-accent">{l.role}</p>
            </div>
          </div>
          <p className="flex flex-1 gap-2 px-5 pb-4 text-[15px] italic text-fg">
            <Quote className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
            {l.pull}
          </p>
          <details className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Read full message</span>
              <span className="hidden group-open:inline">Close message</span>
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-3 px-5 pb-5 text-[15px] leading-relaxed text-muted">
              {l.message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

function Avatar({ person }) {
  if (person.photo) {
    return (
      <Image src={person.photo} alt={`${person.name}, ${person.role}`} width={160} height={160} sizes="72px" className="h-[72px] w-[72px] shrink-0 rounded-sm border border-line object-cover object-top" />
    );
  }
  const initials = person.name.replace(/^(Mr|Mrs|Dr|Sri|Smt)\.?\s+/i, '').split(/[\s.]+/).filter(Boolean).slice(-2).map((w) => w[0]).join('');
  return (
    <span aria-hidden="true" className="bp-grid-dark grid h-[72px] w-[72px] shrink-0 place-items-center rounded-sm font-display text-xl font-bold text-gold-500">
      {initials}
    </span>
  );
}

/** Stretch the last card across leftover columns so the grid has no empty grey cells. */
function lastCellSpan(n) {
  const sm = n % 2 === 1 ? 'sm:col-span-2' : '';
  const lg = { 0: 'lg:col-span-1', 1: 'lg:col-span-3', 2: 'lg:col-span-2' }[n % 3];
  return `${sm} ${lg}`;
}

function GoverningBody() {
  return (
    <>
      <p className="max-w-3xl text-lg leading-relaxed">{governingBodyIntro}</p>
      <p className="title-block mt-8 text-muted">Members, 2023-24</p>
      <ul className="mt-3 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {governingBody.map((m, i) => (
          <li key={m.name} className={`bg-surface p-4 ${i === governingBody.length - 1 ? lastCellSpan(governingBody.length) : ''}`}>
            <p className="font-semibold leading-snug">{m.name}</p>
            <p className="mt-0.5 text-sm text-accent">{m.role}</p>
            {m.note && <p className="mt-0.5 text-xs text-muted">{m.note}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
