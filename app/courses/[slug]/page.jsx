import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, FileText, Mail, Phone, Send } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import DeptIcon from '@/components/ui/DeptIcon';
import { AboutDept, DepartmentGrid, Facilities, HodProfile, Topics, VisionMission } from '@/components/dept/DeptSections';
import { departments, programs, DOCS_BASE } from '@/content/site';
import { getDepartmentContent } from '@/lib/department';


export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = departments.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    title: `Department of ${d.name}`,
    description: `${d.name} at A.M. Reddy College, Narasaraopet: courses, seats, labs, faculty, vision and the Head of Department.`,
    alternates: { canonical: `/courses/${slug}` },
  };
}

const levelsFor = (slug) => Object.values(programs).filter((p) => p.items.some((i) => i.dept === slug)).map((p) => p.label);

export default async function DepartmentPage({ params }) {
  const { slug } = await params;
  const d = departments.find((x) => x.slug === slug);
  if (!d) notFound();

  const c = getDepartmentContent(slug);
  const hod = c.hod;
  const hodName = d.hod || hod?.name;
  const offered = Object.entries(programs).flatMap(([level, p]) =>
    p.items.filter((i) => i.dept === slug).map((i) => ({ ...i, level: p.label, levelKey: level, duration: p.duration, entrance: p.entrance.split(' (')[0].split(' ·')[0] }))
  );
  const levelNames = [...new Set(offered.map((o) => o.level))];
  const seats = offered.reduce((n, o) => n + (o.intake || 0), 0);
  const hasAbout = c.lead.length || c.points.length || c.stats.length || c.established;

  const sections = [
    { id: 'courses', title: 'Courses offered' },
    hasAbout && { id: 'about', title: 'About the department' },
    hod && { id: 'hod', title: 'Head of department' },
    (c.vision || c.missions.length) && { id: 'vision-mission', title: 'Vision & mission' },
    c.facilities.length && { id: 'labs', title: 'Labs & facilities' },
    c.topics.length && { id: 'academics', title: 'Academics & faculty' },
    { id: 'other-departments', title: 'Other departments' },
  ].filter(Boolean);

  const custom = {
    courses: <CoursesOffered offered={offered} />,
    about: <AboutDept c={c} seats={seats} courses={offered.length} />,
    hod: hod && <HodProfile hod={hod} name={hodName} d={d} photo={d.hodPhoto} />,
    'vision-mission': <VisionMission vision={c.vision} missions={c.missions} />,
    labs: <Facilities groups={c.facilities} />,
    academics: <Topics groups={c.topics} />,
    'other-departments': <DepartmentGrid departments={departments} levelsFor={levelsFor} current={slug} />,
  };

  const heroAside = (
    <div className="cut-corner-sm border border-white/15 bg-white/5 p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gold-500 text-ink-900">
          <DeptIcon slug={slug} className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="title-block text-gold-300">Offered as</p>
          <p className="font-semibold">{levelNames.join(' · ') || 'Foundation courses'}</p>
        </div>
      </div>
      {(hodName || d.email) && (
        <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm">
          {hodName && (
            <li className="text-ink-200">
              Head: <span className="text-white">{hodName}</span>
            </li>
          )}
          {d.email && (
            <li>
              <a className="flex items-center gap-2 break-all hover:text-gold-300" href={`mailto:${d.email}`}>
                <Mail className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                {d.email}
              </a>
            </li>
          )}
          {d.phone && (
            <li>
              <a className="flex items-center gap-2 hover:text-gold-300" href={`tel:+91${d.phone}`}>
                <Phone className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                +91 {d.phone}
              </a>
            </li>
          )}
        </ul>
      )}
    </div>
  );

  const after = (
    <div className="cut-corner bp-grid-dark mt-14 flex flex-col items-start justify-between gap-5 p-6 text-white sm:p-8 md:flex-row md:items-center">
      <div>
        <p className="title-block text-gold-500">Interested in {d.short}?</p>
        <p className="mt-2 font-display text-2xl font-bold">Talk to our admissions team about this branch.</p>
      </div>
      <Link href={`/enquire?branch=${encodeURIComponent(d.name)}`} className="inline-flex shrink-0 items-center gap-2 rounded-md bg-ribbon-600 px-5 py-3 font-semibold hover:bg-ribbon-700">
        <Send className="h-4 w-4" aria-hidden="true" /> Enquire about {d.short}
      </Link>
    </div>
  );

  return (
    <SectionedPage
      page={{ href: `/courses/${slug}`, title: d.name, intro: 'Courses, labs, faculty and the Head of Department.', sheet: d.short, sections }}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Courses', href: '/courses' }, { label: d.short, href: `/courses/${slug}` }]}
      eyebrow={`Department · ${d.short}`}
      custom={custom}
      heroAside={heroAside}
      after={after}
    />
  );
}

function CoursesOffered({ offered }) {
  if (!offered.length) {
    return (
      <p className="rounded-sm border border-line bg-surface p-5 text-muted">
        This department teaches the first-year foundation courses (mathematics, physics, chemistry and English) to every B.Tech and Diploma student.
      </p>
    );
  }
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {offered.map((o) => (
        <li key={o.level + o.name} className="flex flex-col rounded-sm border border-line bg-surface">
          <div className="p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">{o.level}</p>
            <p className="mt-1 font-display text-lg font-bold leading-snug">{o.name}</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
              {[
                ['Duration', o.duration],
                ['Seats', o.intake ?? 'Ask us'],
                ['Entrance', o.entrance],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-xs text-muted">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-sm font-semibold">
            {o.syllabus && (
              <a href={DOCS_BASE + encodeURI(o.syllabus)} target="_blank" rel="noopener noreferrer" className="tap inline-flex items-center gap-1 text-accent hover:underline">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Syllabus (PDF)
              </a>
            )}
            <Link href={`/enquire?branch=${encodeURIComponent(o.name)}`} className="tap inline-flex items-center gap-1 text-accent hover:underline">
              <Send className="h-3.5 w-3.5" aria-hidden="true" /> Enquire
            </Link>
            <Link href={`/courses#${o.levelKey}`} className="tap ml-auto inline-flex items-center gap-1 text-muted hover:text-fg">
              All {o.level} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
