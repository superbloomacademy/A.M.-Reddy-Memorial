import Link from 'next/link';
import { ChevronDown, Phone, Send } from 'lucide-react';
import { PageHero } from '@/components/ui/Blueprint';
import LegacyContent from '@/components/ui/LegacyContent';
import SectionNav from './SectionNav';
import { sectionBlocks } from '@/lib/content';

/**
 * One page, many sections. Replaces the old tree of small sub-pages:
 * the visitor scrolls, or jumps with the "On this page" list.
 *
 * `custom` supplies hand-built content for a section id; otherwise the
 * section shows its migrated content (`from` in content/pages.js).
 * `crumbs`, `eyebrow` and `after` let other pages (e.g. a department) reuse the layout.
 */
export default function SectionedPage({ page, custom = {}, heroAside, before, after, crumbs, eyebrow }) {
  // Sections with no content yet are left out entirely (no "coming soon" placeholders).
  const sections = page.sections
    .map((s) => ({ ...s, blocks: custom[s.id] ? null : sectionBlocks(s) }))
    .filter((s) => custom[s.id] || s.blocks.length);
  const nav = sections.map(({ id, title }) => ({ id, title }));

  return (
    <>
      <PageHero
        crumbs={crumbs || [{ label: 'Home', href: '/' }, { label: page.title, href: page.href }]}
        eyebrow={eyebrow}
        title={page.title}
        intro={page.intro}
        sheet={page.sheet || page.title}
      >
        {heroAside}
      </PageHero>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-10 lg:grid-cols-12 lg:px-8 lg:py-14">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="space-y-8 lg:sticky lg:top-28">
            <SectionNav sections={nav} />
            <HelpCard />
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-9">
          <SectionNav sections={nav} variant="chips" />
          {before}
          {sections.map((s, i) => {
            const body = custom[s.id] ?? <LegacyContent blocks={s.blocks} minLevel={3} idPrefix={s.id} />;
            if (s.collapsible) {
              return (
                <section key={s.id} id={s.id} className="scroll-mt-32">
                  <details className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                      <h2 className="font-display text-xl font-bold sm:text-2xl">{s.title}</h2>
                      <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="pb-8">{body}</div>
                  </details>
                </section>
              );
            }
            return (
              <section key={s.id} id={s.id} className={`scroll-mt-32 ${i > 0 ? 'mt-14 border-t border-line pt-10' : ''}`}>
                <h2 className="mb-6 font-display text-2xl font-bold sm:text-3xl">{s.title}</h2>
                {body}
              </section>
            );
          })}
          {after}
          <div className="mt-14 lg:hidden">
            <HelpCard />
          </div>
        </div>
      </div>
    </>
  );
}

function HelpCard() {
  return (
    <div className="cut-corner-sm bp-grid-dark p-5 text-white">
      <p className="title-block text-gold-500">Need help?</p>
      <p className="mt-2 font-display text-lg font-bold">Talk to the admissions office</p>
      <div className="mt-4 grid gap-2 text-sm">
        <Link href="/enquire" className="flex items-center gap-2 rounded-md bg-ribbon-600 px-3 py-2.5 font-semibold hover:bg-ribbon-700">
          <Send className="h-4 w-4" aria-hidden="true" /> Send an enquiry
        </Link>
        <a href="tel:+919550254554" className="flex items-center gap-2 rounded-md border border-white/25 px-3 py-2.5 font-semibold hover:border-gold-500">
          <Phone className="h-4 w-4" aria-hidden="true" /> +91 95502 54554
        </a>
      </div>
    </div>
  );
}
