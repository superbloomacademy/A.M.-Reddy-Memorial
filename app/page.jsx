import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, Award, BadgeCheck, BookOpen, Calendar, ClipboardList, FileCheck2, GraduationCap, Landmark, MapPin, Quote, ScrollText, Trophy, Users,
} from 'lucide-react';
import { SectionHeader, ArrowLink, Button, Dimension } from '@/components/ui/Blueprint';
import DeptIcon from '@/components/ui/DeptIcon';
import Faq from '@/components/ui/Faq';
import Tabs from '@/components/ui/Tabs';
import { college, departments, programs, leadership, recruiters, events, faqs } from '@/content/site';
import { getNotices } from '@/lib/content';

export const metadata = {
  title: { absolute: 'A.M. Reddy Memorial College of Engineering & Technology | Narasaraopet' },
  alternates: { canonical: '/' },
};

const quick = [
  { label: 'Exam results', href: '/exams#results', icon: Trophy },
  { label: 'Exam schedules', href: '/exams#schedules', icon: Calendar },
  { label: 'Academic calendar', href: '/academics#calendars', icon: ClipboardList },
  { label: 'Fee structure', href: '/admissions#fees', icon: ScrollText },
  { label: 'Mandatory disclosure', href: '/accreditation#mandatory-disclosure', icon: FileCheck2 },
];

function ProgramPanel({ level }) {
  const p = programs[level];
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="font-display text-2xl font-bold">{p.title}</p>
        <p className="mt-3 text-muted">{p.blurb}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
          {[
            ['Duration', p.duration],
            ['Entrance', p.entrance],
            ['Eligibility', p.eligibility],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3">
              <dt className="title-block text-muted">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/courses#${level}`} variant="ink">
            Explore {p.label}
          </Button>
          <Button href="/enquire" variant="outline">
            Enquire
          </Button>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
        {p.items.map((it) => (
          <li key={it.name}>
            <Link
              href={`/courses/${it.dept}`}
              className="cut-corner-sm group flex h-full items-start gap-4 border border-line bg-surface p-5 transition-colors hover:border-ink-700"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-50 text-ink-700">
                <DeptIcon slug={it.dept} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{it.name}</span>
                <span className="mt-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
                  {it.intake ? `Intake ${it.intake}` : 'Intake: see admissions'} · {p.duration}
                </span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const notices = getNotices().slice(0, 6);
  const principal = leadership.find((l) => l.id === 'principal');
  const correspondent = leadership.find((l) => l.id === 'correspondent');
  const btechSeats = programs.btech.items.reduce((a, b) => a + (b.intake || 0), 0);

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="bp-grid relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-14 pt-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-6 lg:pt-6">
            <p className="title-block text-accent">§ 00 — Narasaraopet · Andhra Pradesh · Est. {college.established}</p>
            <h1 className="mt-5 text-[2.6rem] font-bold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              Engineering minds,
              <br />
              <span className="relative inline-block">
                imparting excellence.
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-gold-500" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9 C 80 2, 200 2, 298 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted">
              An autonomous, AICTE-approved college affiliated to JNTU Kakinada, offering Diploma, B.Tech and M.Tech programmes on a green
              14.5-acre campus in Palnadu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/enquire">
                Enquire for 2026-27 <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/courses" variant="outline">
                Explore programmes
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              {['Autonomous', 'AICTE approved', 'JNTUK affiliated', '11 departments'].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-leaf-600" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-6">
            <div className="cut-corner relative aspect-[4/3] overflow-hidden rounded-sm border border-line bg-ink-900 shadow-[0_30px_60px_-30px_rgba(10,26,63,.6)] lg:aspect-[5/4]">
              <Image
                src="/legacy/assets/img/clg_img.jpeg"
                alt="A.M. Reddy College academic block and sports ground, Narasaraopet"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[70%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" aria-hidden="true" />
              {/* Callout annotations */}
              <div className="absolute right-[8%] top-[18%] hidden items-center gap-2 sm:flex" aria-hidden="true">
                <span className="h-px w-16 bg-white/80" />
                <span className="rounded-sm bg-white/95 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-900">Academic block</span>
              </div>
              <div className="absolute bottom-[34%] left-[12%] hidden items-center gap-2 sm:flex" aria-hidden="true">
                <span className="rounded-sm bg-white/95 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-900">Sports ground</span>
                <span className="h-px w-12 bg-white/80" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <p className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-gold-500" aria-hidden="true" /> Petlurivaripalem, Narasaraopet
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-gold-300">14.5 acres</p>
              </div>
            </div>
            {/* Counselling code card */}
            <div className="cut-corner-sm relative -mt-10 ml-auto w-[88%] border border-line bg-surface p-5 shadow-xl sm:w-80 lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0 lg:ml-0">
              <span className="ribbon">Admissions open</span>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                {college.counselling.map((c) => (
                  <div key={c.exam}>
                    <dt className="text-xs text-muted">{c.exam}</dt>
                    <dd className="font-mono text-xl font-bold tracking-wide">{c.code}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── QUICK ACCESS ───────── */}
      <section aria-label="Quick access" className="border-b border-line bg-surface">
        <ul className="mx-auto grid max-w-[1320px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {quick.map(({ label, href, icon: Icon }, i) => (
            <li key={href} className={`border-line ${i % 2 === 0 ? 'border-r' : ''} border-b sm:border-b-0 sm:border-r lg:last:border-r-0`}>
              <Link href={href} className="group flex items-center gap-3 px-4 py-5 hover:bg-ink-50 lg:px-6">
                <Icon className="h-5 w-5 text-ribbon-600" aria-hidden="true" strokeWidth={1.75} />
                <span className="text-sm font-semibold sm:text-[15px]">{label}</span>
                <ArrowRight className="ml-auto hidden h-4 w-4 text-muted transition group-hover:translate-x-1 group-hover:text-accent sm:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── BY THE NUMBERS ───────── */}
      <section className="bp-grid-dark">
        <div className="mx-auto max-w-[1320px] px-4 py-16 lg:px-8 lg:py-20" data-reveal>
          <p className="title-block text-gold-500">§ 01 — By the numbers</p>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            <Dimension invert value="14.5" label="Acre green campus" />
            <Dimension invert value={college.libraryVolumes} label="Library books & journals" />
            <Dimension invert value="11" label="Academic departments" />
            <Dimension invert value={`${btechSeats}+`} label="B.Tech seats every year" />
          </div>
        </div>
      </section>

      {/* ───────── PROGRAMS ───────── */}
      <section id="programs" className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
        <div data-reveal>
          <SectionHeader
            index={2}
            label="Programmes"
            title="Find the programme that fits your future"
            intro="Three levels of study, eleven departments, one campus. Every programme is designed and examined under our autonomous status."
            action={<ArrowLink href="/courses">Compare all programmes</ArrowLink>}
          />
        </div>
        <div className="mt-10">
          <Tabs
            sticky={false}
            tabs={[
              { label: `B.Tech · ${programs.btech.items.length} branches`, content: <ProgramPanel level="btech" /> },
              { label: `Diploma · ${programs.diploma.items.length} branches`, content: <ProgramPanel level="diploma" /> },
              { label: `M.Tech · ${programs.mtech.items.length} specialisations`, content: <ProgramPanel level="mtech" /> },
            ]}
          />
        </div>
      </section>

      {/* ───────── NOTICES + EVENTS ───────── */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeader index={3} label="Notices" title="Latest from campus" />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {notices.map((n, i) => (
                <li key={n.href}>
                  <a href={n.href} target="_blank" rel="noopener noreferrer" className="group flex gap-4 py-4">
                    <span className="w-24 shrink-0 font-mono text-xs text-muted">{n.date}</span>
                    <span className="min-w-0 flex-1 text-[15px] font-medium group-hover:text-accent">
                      {i < 2 && <span className="ribbon mr-2 !py-0.5 !text-[9px]">New</span>}
                      {n.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ArrowLink href="/notices" className="mt-6">
              All notices & circulars
            </ArrowLink>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <div className="flex items-end justify-between">
              <p className="title-block text-muted">Recent events</p>
              <ArrowLink href="/campus-life#events">All events</ArrowLink>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {events.slice(0, 4).map((e, i) => (
                <li key={e.title} className={i === 0 ? 'sm:col-span-2' : ''}>
                  <Link href={e.href} className="group relative block overflow-hidden rounded-sm border border-line bg-ink-900">
                    <div className={`relative ${i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                      <Image src={e.img} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <span className="title-block text-gold-300">{e.tag}</span>
                      <p className="mt-1 font-display text-lg font-bold leading-snug">{e.title}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── DEPARTMENTS ───────── */}
      <section className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
        <div data-reveal>
          <SectionHeader
            index={4}
            label="Departments"
            title="Eleven departments, one engineering mindset"
            action={<ArrowLink href='/courses#departments'>All departments</ArrowLink>}
          />
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {departments.map((d, i) => (
            <li key={d.slug} className="bg-surface">
              <Link href={`/courses/${d.slug}`} className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-ink-900 hover:text-white">
                <div className="flex items-start justify-between">
                  <span className="text-ink-700 transition-colors group-hover:text-gold-500">
                    <DeptIcon slug={d.slug} className="h-8 w-8" />
                  </span>
                  <span className="font-mono text-xs text-muted group-hover:text-ink-200">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent group-hover:text-gold-300">{d.short}</p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug">{d.name}</p>
                </div>
              </Link>
            </li>
          ))}
          <li className="bg-ribbon-600 text-white">
            <Link href="/enquire" className="flex h-full flex-col justify-between gap-8 p-6 hover:bg-ribbon-700">
              <GraduationCap className="h-8 w-8" aria-hidden="true" strokeWidth={1.5} />
              <div>
                <p className="font-display text-lg font-bold">Not sure which branch?</p>
                <p className="mt-1 text-sm text-white/85">Talk to our admissions counsellors →</p>
              </div>
            </Link>
          </li>
        </ul>
      </section>

      {/* ───────── CAMPUS LIFE ───────── */}
      <section className="bp-grid-dark text-white">
        <div className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
          <div data-reveal>
            <SectionHeader
              invert
              index={5}
              label="Campus life"
              title="A campus built for learning and belonging"
              intro="Hostels, transport, sports, NSS, a digital library and celebrations all year round on 14.5 green acres."
            />
          </div>
          <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4" data-reveal>
            {[
              { src: '/legacy/assets/img/gallery/gallery1.jpg', label: 'Central courtyard', href: '/about', cls: 'col-span-2 row-span-2' },
              { src: '/legacy/assets/img/gallery/home/freshers-day.jpg', label: 'Freshers Day', href: '/campus-life#event-btech-freshers-day-2026', cls: '' },
              { src: '/legacy/assets/img/latest-events/national-science-day-2025.jpg', label: 'National Science Day', href: '/campus-life#events', cls: '' },
              { src: '/legacy/assets/img/latest-events/nss-road-safety-2025.jpg', label: 'NSS · Road safety', href: '/campus-life#nss', cls: '' },
              { src: '/legacy/assets/img/gallery/home/dussehra-day.jpg', label: 'Festivals', href: '/campus-life#event-dussehra-day-2026', cls: '' },
            ].map((t) => (
              <Link key={t.src} href={t.href} className={`group relative overflow-hidden rounded-sm ${t.cls}`}>
                <Image src={t.src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider">
                  <span className="h-px w-6 bg-gold-500" /> {t.label}
                </span>
              </Link>
            ))}
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: 'Hostels', href: '/campus-life#hostels', icon: Users },
              { label: 'Library', href: '/academics#library', icon: BookOpen },
              { label: 'Events & fests', href: '/campus-life#events', icon: Trophy },
              { label: 'Incubation centre', href: '/academics#incubation', icon: Award },
            ].map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="flex items-center gap-3 rounded-sm border border-white/15 px-4 py-4 font-semibold hover:border-gold-500 hover:text-gold-300">
                  <Icon className="h-5 w-5 text-gold-500" aria-hidden="true" strokeWidth={1.75} /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── PLACEMENTS ───────── */}
      <section className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeader index={6} label="Training & placements" title="Ready for industry from year one" />
            <p className="mt-5 text-muted">
              Our Training &amp; Placement cell runs aptitude, communication and technical training, internships, industrial visits and campus
              drives with leading recruiters, supported by an Industry–Institute Interaction Cell and MoUs with industry partners.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/placements" variant="ink">
                Placements
              </Button>
              <Button href="/academics#collaborations" variant="outline">
                MoUs & collaborations
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <p className="title-block text-muted">Our recruiters</p>
            <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-4">
              {recruiters.map((src, i) => (
                <li key={src} className="flex h-24 items-center justify-center bg-white p-4">
                  <Image src={src} alt={`Recruiter ${i + 1}`} width={170} height={40} className="h-auto max-h-10 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── LEADERSHIP ───────── */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
          <div data-reveal>
            <SectionHeader index={7} label="Leadership" title="A message from our leaders" />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[correspondent, principal].map((p) => (
              <figure key={p.id} className="cut-corner flex flex-col gap-6 border border-line bg-bg p-6 sm:flex-row sm:p-8" data-reveal>
                <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-sm bg-ink-100">
                  <Image src={p.photo} alt={p.name} fill sizes="112px" className="object-cover object-top" />
                </div>
                <div>
                  <Quote className="h-6 w-6 text-ribbon-600" aria-hidden="true" />
                  <blockquote className="mt-3 text-[17px] leading-relaxed">{p.quote}</blockquote>
                  <figcaption className="mt-5">
                    <p className="font-display text-lg font-bold">{p.name}</p>
                    <p className="text-sm text-muted">{p.role}</p>
                    <ArrowLink href={p.href} className="mt-3 text-sm">
                      Read full message
                    </ArrowLink>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── RECOGNITION ───────── */}
      <section className="mx-auto max-w-[1320px] px-4 py-20 lg:px-8 lg:py-24">
        <div data-reveal>
          <SectionHeader
            index={8}
            label="Recognition"
            title="Approved, affiliated and accountable"
            intro="Every approval, accreditation report and statutory disclosure is published and searchable."
            action={<ArrowLink href="/accreditation">Accreditation hub</ArrowLink>}
          />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {[
            { t: 'AICTE', d: 'Approved since 2007-08. Every approval letter published.', href: '/accreditation#aicte', icon: Landmark },
            { t: 'JNTU Kakinada', d: 'Affiliated university. Autonomous status for our own curriculum and exams.', href: '/about', icon: GraduationCap },
            { t: 'NAAC', d: 'Self-Study Report and DVV clarifications with all evidence documents.', href: '/accreditation#naac', icon: Award },
            { t: 'NIRF & NBA', d: 'National ranking data and programme accreditation reports.', href: '/accreditation#nirf', icon: FileCheck2 },
          ].map(({ t, d, href, icon: Icon }) => (
            <li key={t}>
              <Link href={href} className="cut-corner-sm group flex h-full flex-col gap-4 border border-line bg-surface p-6 hover:border-ink-700">
                <Icon className="h-7 w-7 text-ink-700" aria-hidden="true" strokeWidth={1.5} />
                <p className="font-display text-xl font-bold">{t}</p>
                <p className="text-sm text-muted">{d}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-[1320px] px-4 pb-8 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <SectionHeader index={9} label="FAQ" title="Questions parents and students ask" />
            <p className="mt-4 text-muted">
              Still unsure? Call <a className="font-semibold text-accent underline" href="tel:+919550254554">+91 95502 54554</a> or{' '}
              <Link className="font-semibold text-accent underline" href="/contact">visit the campus</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />
    </>
  );
}
