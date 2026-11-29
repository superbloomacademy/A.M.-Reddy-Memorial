import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FacebookIcon as Facebook, InstagramIcon as Instagram, XIcon as Twitter } from '@/components/ui/BrandIcons';
import { college } from '@/content/site';
import { footerNav } from '@/content/navigation';

export default function Footer() {
  // Year in Indian time, so the footer never shows last year on 1 January morning.
  const year = new Intl.DateTimeFormat('en-IN', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date());
  return (
    <footer className="bp-grid-dark no-print relative mt-24 text-ink-100">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="title-block text-gold-500">§ Admissions 2026-27</p>
            <p className="mt-2 max-w-xl font-display text-3xl font-bold text-white md:text-4xl">Start your engineering journey at AMRN.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="rounded-md bg-ribbon-600 px-5 py-3 font-semibold text-white hover:bg-ribbon-700">
              Enquire now
            </Link>
            <a href={`tel:${college.phones.admissions.replace(/\s/g, '')}`} className="rounded-md border border-white/30 px-5 py-3 font-semibold text-white hover:border-gold-500">
              Call {college.phones.admissions}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Link href="/" className="flex items-center gap-3 hover:opacity-90" aria-label="A.M. Reddy Memorial College of Engineering & Technology, home">
            <Image src="/legacy/assets/img/logo.png" alt="" width={56} height={56} className="rounded-full bg-white p-0.5" />
            <span>
              <span className="block font-display text-lg font-bold leading-tight text-white">A.M. Reddy Memorial College</span>
              <span className="block text-sm text-ink-200">of Engineering &amp; Technology</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-ink-200">
            {college.status.join(' · ')}. Established {college.established} by the {college.society}.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <a href={college.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {college.address.line1}, {college.address.city} – {college.address.pin}, {college.address.district} Dt., {college.address.state}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <span>
                <a href="tel:08647247190" className="hover:text-white">{college.phones.office}</a> ·{' '}
                <a href="tel:+919550254554" className="hover:text-white">{college.phones.admissions}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <a href={`mailto:${college.emails.principal}`} className="break-all hover:text-white">{college.emails.principal}</a>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {[
              [college.social.facebook, Facebook, 'Facebook'],
              [college.social.instagram, Instagram, 'Instagram'],
              [college.social.x, Twitter, 'X (Twitter)'],
            ].map(([href, Icon, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 hover:border-gold-500 hover:text-gold-300">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <p className="title-block text-gold-500">{col.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="tap text-ink-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-2">
          <p className="title-block text-gold-500">Counselling codes</p>
          <dl className="mt-4 space-y-2 text-sm">
            {college.counselling.map((c) => (
              <div key={c.exam} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                <dt className="text-ink-200">{c.exam}</dt>
                <dd className="font-mono font-semibold text-white">{c.code}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-ink-200">
            Women helpline:{' '}
            <a href="tel:+919550254554" className="text-white hover:underline">{college.phones.womenHelpline}</a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-6 text-xs text-ink-200 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {college.established}–{year} A.M. Reddy Memorial College of Engineering &amp; Technology, run by the {college.society}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of use</Link></li>
            <li><Link href="/accessibility" className="hover:text-white">Accessibility</Link></li>
            <li><Link href="/documents" className="hover:text-white">Document library</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
