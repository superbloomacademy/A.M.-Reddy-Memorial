import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Droplet,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Leaf,
  Lightbulb,
  Mail,
  ShieldCheck,
  Smartphone,
  Sprout,
  Users,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import EventGallery from '@/components/campus/EventGallery';
import LegacyContent, { Segs } from '@/components/ui/LegacyContent';
import { PAGES } from '@/content/pages';
import { college } from '@/content/site';
import { hostelIntro, hostelFeatures, hostelRules, alumniIntro, alumniEligibility, alumniGoals } from '@/content/campus';
import { getEvents, getNss } from '@/lib/campus';

export const metadata = {
  title: 'Campus life',
  description: 'Hostels, celebrations, technical events, NSS volunteering and the alumni community at A.M. Reddy College, Narasaraopet.',
  alternates: { canonical: '/campus-life' },
};

const ICONS = { building: Building2, shield: ShieldCheck, wifi: Wifi, users: Users, briefcase: Briefcase, graduation: GraduationCap, award: Award, lightbulb: Lightbulb, calendar: CalendarDays };

/** Icon for an NSS activity, from its wording. */
function activityIcon(t) {
  const s = t.toLowerCase();
  if (/blood/.test(s)) return Droplet;
  if (/tree|green|plantation/.test(s)) return Leaf;
  if (/water|pump|tank/.test(s)) return Waves;
  if (/hospital|health|wheelchair|aids|patients/.test(s)) return HeartPulse;
  if (/food|bread|fruits|milk/.test(s)) return UtensilsCrossed;
  if (/digital/.test(s)) return Smartphone;
  if (/women|beti/.test(s)) return Users;
  if (/farmer|agricultur|fertili/.test(s)) return Sprout;
  if (/seminar|awareness/.test(s)) return BookOpen;
  return HandHeart;
}

/** "Donation of two Wheelchairs to Govt. General Hospital (on the occasion of World's Health Day)" → title + occasion. */
function splitOccasion(t) {
  const m = t.match(/^(.*?)\s*\((?:on the occasion of\s*)?([^)]*)\)\s*$/i);
  return m ? { title: m[1], note: m[2].replace(/^an initiative to create awareness on\s*/i, '') } : { title: t, note: '' };
}

export default function CampusLifePage() {
  const events = getEvents();
  const nss = getNss();
  const photoCount = events.reduce((n, e) => n + e.photos.length, 0);

  const heroAside = (
    <dl className="cut-corner-sm grid grid-cols-3 gap-3 border border-white/15 bg-white/5 p-5 text-center">
      {[
        [college.campusAcres, 'Acre campus'],
        [events.length, 'Events'],
        [nss.activities.length + nss.highlights.length, 'NSS drives'],
      ].map(([v, l]) => (
        <div key={l}>
          <dt className="text-xs text-ink-200">{l}</dt>
          <dd className="font-display text-3xl font-bold text-white">{v}</dd>
        </div>
      ))}
    </dl>
  );

  const custom = {
    hostels: (
      <div className="grid gap-6">
        <p className="max-w-3xl text-lg leading-relaxed">{hostelIntro}</p>
        <ul className="grid gap-4 md:grid-cols-3">
          {hostelFeatures.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <li key={f.title} className="rounded-sm border border-line bg-surface p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-ink-900 text-gold-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-lg font-bold leading-snug">{f.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
              </li>
            );
          })}
        </ul>
        <details className="group rounded-sm border border-line bg-surface">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block font-display text-lg font-bold">Hostel rules</span>
              <span className="block text-sm text-muted">{hostelRules.length} rules for boys&apos; and girls&apos; hostels</span>
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ol className="grid gap-3 border-t border-line p-5 md:grid-cols-2">
            {hostelRules.map((r, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                <span className="w-6 shrink-0 font-mono text-sm font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-muted">{r}</span>
              </li>
            ))}
          </ol>
        </details>
        <p className="text-sm text-muted">
          For hostel fees and seats, <Link href="/enquire" className="font-semibold text-accent underline">send an enquiry</Link> or call the admissions office.
        </p>
      </div>
    ),

    events: (
      <EventGallery
        events={events.map((e) => ({
          id: e.id,
          kind: e.kind,
          title: e.title,
          date: { label: e.date.label },
          excerpt: e.excerpt,
          photos: e.photos,
          story: e.paras.length
            ? e.paras.map((p, i) => (
                <p key={i}>
                  <Segs segs={p} />
                </p>
              ))
            : null,
        }))}
      />
    ),

    nss: (
      <div className="grid gap-8">
        {nss.purpose && (
          <p className="max-w-3xl text-lg leading-relaxed">
            <Segs segs={nss.purpose} />
          </p>
        )}

        {nss.highlights.length > 0 && (
          <ul className="grid gap-4 md:grid-cols-2">
            {nss.highlights.map((h) => (
              <li key={h.title} className="overflow-hidden rounded-sm border border-line bg-surface">
                <div className="relative aspect-[16/9] bg-ink-100">
                  <Image src={h.photo.src} alt={h.photo.alt && h.photo.alt !== 'NSS' ? h.photo.alt : h.title} fill sizes="(min-width: 768px) 440px, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg font-bold leading-snug">{h.title}</p>
                  {h.text && <p className="mt-2 text-[15px] leading-relaxed text-muted">{h.text}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}

        {nss.activities.length > 0 && (
          <div>
            <h3 className="font-display text-xl font-bold">What our volunteers have done</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nss.activities.map((a) => {
                const Icon = activityIcon(a);
                const { title, note } = splitOccasion(a);
                return (
                  <li key={a} className="flex gap-3 rounded-sm border border-line bg-surface p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-leaf-50 text-leaf-600">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold leading-snug">{title}</span>
                      {note && <span className="mt-0.5 block text-xs text-muted">{note}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {nss.objectives.length > 0 && (
          <div>
            <h3 className="font-display text-xl font-bold">What NSS builds in you</h3>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {nss.objectives.map((o, i) => (
                <li key={i} className="bg-surface p-4">
                  {o.label && <p className="font-semibold">{o.label}</p>}
                  <p className="mt-1 text-sm text-muted">
                    <Segs segs={o.segs} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <details className="group rounded-sm border border-line bg-surface">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block font-display text-lg font-bold">About the NSS cell</span>
              <span className="block text-sm text-muted">Functions, committee members, meetings and reporting</span>
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid gap-6 border-t border-line p-5">
            {[
              ['Functions', nss.functions],
              ['Meetings', nss.meetings],
              ['Reporting & records', nss.reporting],
            ].map(
              ([title, list]) =>
                list.length > 0 && (
                  <div key={title}>
                    <h4 className="title-block text-muted">{title}</h4>
                    <ul className="mt-3 grid gap-2 md:grid-cols-2">
                      {list.map((it, i) => (
                        <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
                          <span className="text-muted">
                            {it.label && <strong className="font-semibold text-fg">{it.label}: </strong>}
                            <Segs segs={it.segs} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
            )}
            {nss.committee.length > 0 && (
              <div>
                <h4 className="title-block mb-3 text-muted">Committee</h4>
                <LegacyContent blocks={nss.committee} />
              </div>
            )}
          </div>
        </details>
      </div>
    ),

    alumni: (
      <div className="grid gap-6">
        <p className="max-w-3xl text-lg leading-relaxed">{alumniIntro}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {alumniGoals.map((g) => {
            const Icon = ICONS[g.icon];
            return (
              <li key={g.title} className="flex gap-3 rounded-sm border border-line bg-surface p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ribbon-50 text-accent">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{g.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{g.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="cut-corner bp-grid-dark flex flex-col items-start justify-between gap-5 p-6 text-white sm:p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="title-block text-gold-500">AMRN graduate?</p>
            <p className="mt-2 font-display text-2xl font-bold">You are already a member.</p>
            <p className="mt-2 text-ink-200">{alumniEligibility} Tell us where you are now and stay in touch.</p>
          </div>
          <a href={`mailto:${college.emails.principal}?subject=${encodeURIComponent('Alumni: staying in touch')}`} className="inline-flex shrink-0 items-center gap-2 rounded-md bg-ribbon-600 px-5 py-3 font-semibold hover:bg-ribbon-700">
            <Mail className="h-4 w-4" aria-hidden="true" /> Get in touch
          </a>
        </div>
      </div>
    ),
  };

  return <SectionedPage page={PAGES['campus-life']} custom={custom} heroAside={heroAside} />;
}
