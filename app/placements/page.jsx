import Image from 'next/image';
import Link from 'next/link';
import { Briefcase, Building2, GraduationCap, Mail, Phone, Presentation, Users } from 'lucide-react';
import InnerPage from '@/components/layout/InnerPage';
import LegacyContent from '@/components/ui/LegacyContent';
import { recruiters } from '@/content/site';
import { getLegacyPage } from '@/lib/content';

export const metadata = {
  title: 'Training & placements',
  description: 'Training and placements at A.M. Reddy College, Narasaraopet: recruiters, aptitude and technical training, internships and the placement officer contact.',
  alternates: { canonical: '/placements' },
};

export default function PlacementsPage() {
  const legacy = getLegacyPage('/placements/');
  const blocks = (legacy?.sources || []).flatMap((s) => s.blocks);
  const committee = (getLegacyPage('/committees/self-learning/')?.sources || []).flatMap((s) => s.blocks);

  return (
    <InnerPage
      path="/placements"
      title="Training & placements"
      intro="From aptitude training in the first year to campus drives in the final year, the Training & Placement cell prepares every student for a career."
    >
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [Presentation, 'Aptitude & soft skills', 'Training in aptitude, reasoning, communication and interview skills.'],
          [GraduationCap, 'Technical training', 'Certification courses and coding practice aligned to industry roles.'],
          [Building2, 'Industry interaction', 'Guest lectures, industrial visits and internships through the IIIC.'],
          [Briefcase, 'Campus drives', 'On-campus and pooled drives with recruiting companies.'],
        ].map(([Icon, t, d]) => (
          <li key={t} className="cut-corner-sm border border-line bg-surface p-5">
            <Icon className="h-6 w-6 text-ribbon-600" aria-hidden="true" strokeWidth={1.75} />
            <p className="mt-3 font-display text-lg font-bold">{t}</p>
            <p className="mt-1 text-sm text-muted">{d}</p>
          </li>
        ))}
      </ul>

      <section className="mt-14" aria-labelledby="rec">
        <h2 id="rec" className="font-display text-3xl font-bold">Our recruiters</h2>
        <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-4">
          {recruiters.map((src, i) => (
            <li key={src} className="flex h-24 items-center justify-center bg-white p-4">
              <Image src={src} alt={`Recruiter ${i + 1}`} width={170} height={40} className="h-auto max-h-10 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </section>

      {blocks.length > 0 && (
        <section className="mt-14">
          <LegacyContent blocks={blocks} />
        </section>
      )}

      {committee.length > 0 && (
        <section className="mt-14" aria-labelledby="cgtp">
          <h2 id="cgtp" className="font-display text-3xl font-bold">Career Guidance, Training &amp; Placement Committee</h2>
          <div className="mt-6">
            <LegacyContent blocks={committee} />
          </div>
        </section>
      )}

      <section className="cut-corner bp-grid-dark mt-14 grid gap-6 p-8 text-white md:grid-cols-2 md:items-center">
        <div>
          <p className="title-block text-gold-500">§ Training &amp; Placement Officer</p>
          <p className="mt-2 font-display text-2xl font-bold">Mr. P. Nagur Meeriah</p>
          <p className="mt-1 text-ink-200">Recruiters: invite AMRN students to your next drive.</p>
        </div>
        <ul className="space-y-3 md:justify-self-end">
          <li><a href="tel:+919704800713" className="flex items-center gap-3 font-semibold hover:text-gold-300"><Phone className="h-4 w-4 text-gold-500" aria-hidden="true" /> +91 97048 00713</a></li>
          <li><a href="mailto:tpoamr@gmail.com" className="flex items-center gap-3 font-semibold hover:text-gold-300"><Mail className="h-4 w-4 text-gold-500" aria-hidden="true" /> tpoamr@gmail.com</a></li>
          <li><Link href="/academics#collaborations" className="flex items-center gap-3 font-semibold hover:text-gold-300"><Users className="h-4 w-4 text-gold-500" aria-hidden="true" /> MoUs &amp; industry partners</Link></li>
        </ul>
      </section>
    </InnerPage>
  );
}
