import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Search } from 'lucide-react';
import SectionedPage from '@/components/layout/SectionedPage';
import { PAGES, GENERIC_PAGES } from '@/content/pages';
import { allDocuments } from '@/lib/content';

/**
 * One-level pages built from content/pages.js: /exams,
 * /accreditation, /committees. Anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return GENERIC_PAGES.map((page) => ({ page }));
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  const p = PAGES[page];
  if (!p || !GENERIC_PAGES.includes(page)) return {};
  return {
    title: p.title,
    description: `${p.intro} A.M. Reddy College, Narasaraopet.`.slice(0, 160),
    alternates: { canonical: p.href },
  };
}

export default async function Page({ params }) {
  const { page } = await params;
  const p = PAGES[page];
  if (!p || !GENERIC_PAGES.includes(page)) notFound();

  const before =
    page === 'accreditation' ? (
      <Link href="/documents" className="mb-8 flex items-center gap-3 rounded-sm border border-line bg-surface p-4 font-semibold hover:border-ink-700">
        <Search className="h-5 w-5 text-accent" aria-hidden="true" />
        Looking for one document? Search all {allDocuments().length} in the document library
      </Link>
    ) : null;

  return <SectionedPage page={p} before={before} />;
}
