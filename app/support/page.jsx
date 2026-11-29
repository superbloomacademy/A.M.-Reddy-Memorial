import { headers } from 'next/headers';
import { Lock, Phone, ShieldAlert } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import GrievanceForm from '@/components/forms/GrievanceForm';
import { formToken } from '@/lib/security';
import { PAGES } from '@/content/pages';
import { college } from '@/content/site';

export const metadata = {
  title: 'Student support & grievance',
  description: 'Raise a grievance online, or contact the anti-ragging committee, ICC, SC/ST cell, women welfare, counselling or ombudsperson at A.M. Reddy College.',
  alternates: { canonical: '/support' },
};

export default async function SupportPage() {
  const nonce = (await headers()).get('x-nonce') || undefined;

  const heroAside = (
    <ul className="space-y-3 text-sm">
      <li className="flex items-center gap-3"><Lock className="h-5 w-5 text-gold-500" aria-hidden="true" /> Handled confidentially</li>
      <li><a href="tel:18001805522" className="flex items-center gap-3 hover:text-gold-300"><ShieldAlert className="h-5 w-5 text-gold-500" aria-hidden="true" /> UGC anti-ragging helpline: 1800-180-5522</a></li>
      <li><a href={`tel:${college.phones.womenHelpline.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-gold-300"><Phone className="h-5 w-5 text-gold-500" aria-hidden="true" /> Women helpline: {college.phones.womenHelpline}</a></li>
    </ul>
  );

  const custom = {
    grievance: (
      <>
        <p className="mb-6 max-w-3xl text-muted">
          Students, parents and staff can use this form. You will get a reference number, and the grievance committee will respond. For ragging or harassment, also use
          the contacts in the sections below.
        </p>
        <GrievanceForm token={formToken()} nonce={nonce} />
      </>
    ),
  };

  return <SectionedPage page={PAGES.support} custom={custom} heroAside={heroAside} />;
}
