import { headers } from 'next/headers';
import { Clock, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import InnerPage from '@/components/layout/InnerPage';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { formToken } from '@/lib/security';
import { college } from '@/content/site';

export const metadata = {
  title: 'Admission enquiry',
  description: 'Send an admission enquiry for Diploma, B.Tech or M.Tech 2026-27 at A.M. Reddy College, Narasaraopet. Our admissions team will call you back.',
  alternates: { canonical: '/enquire' },
};

export default async function EnquirePage({ searchParams }) {
  const sp = await searchParams;
  const branch = typeof sp?.branch === 'string' ? sp.branch.slice(0, 100) : '';
  const nonce = (await headers()).get('x-nonce') || undefined;

  return (
    <InnerPage
      path="/enquire"
      title="Admission enquiry 2026-27"
      intro="Takes about a minute. Our admissions counsellors will call you back, usually within one working day."
      heroAside={
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-gold-500" aria-hidden="true" /> Call-back within 1 working day</li>
          <li className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-gold-500" aria-hidden="true" /> Your details stay private</li>
          <li><a href={`tel:${college.phones.admissions.replace(/\s/g, '')}`} className="flex items-center gap-3 font-semibold hover:text-gold-300"><Phone className="h-5 w-5 text-gold-500" aria-hidden="true" /> {college.phones.admissions}</a></li>
        </ul>
      }
    >
      <div className="grid gap-10 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <EnquiryForm token={formToken()} defaultBranch={branch} nonce={nonce} />
        </div>
        <aside className="xl:col-span-4">
          <div className="cut-corner border border-line bg-surface p-6">
            <p className="title-block text-accent">Prefer to talk?</p>
            <ul className="mt-4 space-y-4 text-[15px]">
              <li>
                <a href="tel:+919550254554" className="flex items-center gap-3 font-semibold hover:text-accent"><Phone className="h-5 w-5 text-ribbon-600" aria-hidden="true" /> +91 95502 54554</a>
              </li>
              <li>
                <a href="tel:+919866477742" className="flex items-center gap-3 font-semibold hover:text-accent"><Phone className="h-5 w-5 text-ribbon-600" aria-hidden="true" /> +91 98664 77742</a>
              </li>
              <li>
                <a href={`https://wa.me/${college.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-accent"><MessageCircle className="h-5 w-5 text-ribbon-600" aria-hidden="true" /> WhatsApp the admissions office</a>
              </li>
            </ul>
            <div className="mt-6 border-t border-line pt-5">
              <p className="title-block text-muted">Counselling codes</p>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                {college.counselling.map((c) => (
                  <div key={c.exam}>
                    <dt className="text-xs text-muted">{c.exam}</dt>
                    <dd className="font-mono text-lg font-bold">{c.code}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </InnerPage>
  );
}
