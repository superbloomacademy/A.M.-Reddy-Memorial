import Link from 'next/link';
import { ArrowRight, Phone, Send } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import Faq from '@/components/ui/Faq';
import { Button } from '@/components/ui/Blueprint';
import { PAGES } from '@/content/pages';
import { college, programs, faqs } from '@/content/site';

export const metadata = {
  title: 'Admissions 2026-27',
  description: 'Admissions to Diploma, B.Tech and M.Tech at A.M. Reddy College, Narasaraopet. EAPCET, POLYCET and ECET code AMRN; PGECET code AMRN1. Process, fees and enquiry.',
  alternates: { canonical: '/admissions' },
};

const steps = [
  { t: 'Choose your course', d: 'Compare Diploma, B.Tech and M.Tech branches, seats and eligibility on the Courses page.' },
  { t: 'Write the entrance exam', d: 'AP EAPCET for B.Tech, POLYCET for Diploma, ECET for lateral entry, PGECET/GATE for M.Tech.' },
  { t: 'Give our code in counselling', d: 'Use AMRN (EAPCET / POLYCET / ECET) or AMRN1 (PGECET) during web options.' },
  { t: 'Report to the college', d: 'Bring your allotment order and original certificates to complete admission.' },
];

export default function AdmissionsPage() {
  const heroAside = (
    <div className="cut-corner-sm border border-white/15 bg-white/5 p-5">
      <span className="ribbon">Counselling codes</span>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        {college.counselling.map((c) => (
          <div key={c.exam}>
            <dt className="text-xs text-ink-200">{c.exam}</dt>
            <dd className="font-mono text-2xl font-bold text-white">{c.code}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  const custom = {
    'how-to-join': (
      <>
        <ol className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.t} className="bg-surface p-6">
              <p className="font-mono text-4xl font-bold text-ribbon-600">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-3 font-display text-lg font-bold">{s.t}</p>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {Object.entries(programs).map(([k, p]) => (
            <Link key={k} href={`/courses#${k}`} className="cut-corner-sm group flex items-center justify-between gap-3 border border-line bg-surface p-5 hover:border-ink-700">
              <span>
                <span className="title-block block text-accent">{p.label}</span>
                <span className="mt-1 block text-sm text-muted">{p.duration} · {p.items.length} {k === 'mtech' ? 'specialisations' : 'branches'}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <div className="cut-corner bp-grid-dark mt-8 grid gap-6 p-6 text-white md:grid-cols-2 md:items-center sm:p-8">
          <div>
            <p className="font-display text-2xl font-bold">Questions about seats, fees or scholarships?</p>
            <p className="mt-2 text-ink-200">Our counsellors help students and parents choose the right branch.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href="/enquire"><Send className="h-4 w-4" aria-hidden="true" /> Send an enquiry</Button>
            <Button href="tel:+919550254554" variant="ghostLight"><Phone className="h-4 w-4" aria-hidden="true" /> +91 95502 54554</Button>
          </div>
        </div>
      </>
    ),
    faq: <Faq items={faqs} />,
  };

  return <SectionedPage page={PAGES.admissions} custom={custom} heroAside={heroAside} />;
}
