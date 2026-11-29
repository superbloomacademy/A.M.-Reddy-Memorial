import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import CourseExplorer from '@/components/ui/CourseExplorer';
import DeptIcon from '@/components/ui/DeptIcon';
import { PAGES } from '@/content/pages';
import { programs, departments, DOCS_BASE } from '@/content/site';

export const metadata = {
  title: 'Courses & departments',
  description: 'All Diploma, B.Tech and M.Tech courses at A.M. Reddy College, Narasaraopet, with seats, eligibility, entrance exam, syllabus and departments. EAPCET code AMRN.',
  alternates: { canonical: '/courses' },
};

const levelsFor = (slug) => Object.values(programs).filter((p) => p.items.some((i) => i.dept === slug)).map((p) => p.label);

export default function CoursesPage() {
  const levels = Object.entries(programs).map(([key, p]) => ({
    key,
    label: p.label,
    duration: p.duration,
    entrance: p.entrance,
    eligibility: p.eligibility,
    blurb: p.blurb,
    count: p.items.length,
  }));

  const rows = Object.entries(programs).flatMap(([key, p]) =>
    p.items.map((i) => ({
      id: `${key}-${i.dept}-${i.name}`,
      name: i.name,
      dept: i.dept,
      intake: i.intake ?? null,
      level: p.label,
      levelKey: key,
      duration: p.duration,
      entrance: p.entrance.split(' (')[0].split(' ·')[0],
      deptShort: departments.find((d) => d.slug === i.dept)?.short,
      syllabusHref: i.syllabus ? DOCS_BASE + encodeURI(i.syllabus) : null,
    }))
  );

  const heroAside = (
    <dl className="cut-corner-sm grid grid-cols-3 gap-3 border border-white/15 bg-white/5 p-5 text-center">
      {levels.map((l) => (
        <div key={l.key}>
          <dt className="text-xs text-ink-200">{l.label}</dt>
          <dd className="font-display text-3xl font-bold text-white">{l.count}</dd>
        </div>
      ))}
    </dl>
  );

  const custom = {
    find: <CourseExplorer levels={levels} rows={rows} />,
    departments: (
      <>
        <p className="mb-5 max-w-3xl text-muted">Each department page has its courses, labs, faculty, vision and Head of Department.</p>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {departments.map((d) => {
            const lv = levelsFor(d.slug);
            return (
              <li key={d.slug}>
                <Link href={`/courses/${d.slug}`} className="group flex h-full items-center gap-4 rounded-sm border border-line bg-surface p-4 transition-colors hover:border-ink-700">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-900 text-gold-500">
                    <DeptIcon slug={d.slug} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug">{d.name}</span>
                    <span className="mt-0.5 block text-xs text-muted">{lv.length ? lv.join(' · ') : 'First-year foundation courses'}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </>
    ),
  };

  custom.heads = (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {departments
        .filter((d) => d.hod)
        .map((d) => (
          <li key={d.slug}>
            <Link href={`/courses/${d.slug}#hod`} className="group flex h-full items-center gap-4 rounded-sm border border-line bg-surface p-3 transition-colors hover:border-ink-700">
              <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-ink-100">
                {d.hodPhoto && <Image src={d.hodPhoto} alt="" fill sizes="56px" className="object-cover object-top" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{d.hod}</span>
                <span className="mt-0.5 block text-xs text-muted">Head, {d.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </li>
        ))}
    </ul>
  );

  return <SectionedPage page={PAGES.courses} custom={custom} heroAside={heroAside} />;
}
