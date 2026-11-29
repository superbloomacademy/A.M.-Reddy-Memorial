import Link from 'next/link';
import { Home } from 'lucide-react';
import { SearchButton } from '@/components/layout/SearchButton';
import DocumentTitle from '@/components/layout/DocumentTitle';

export const metadata = {
  title: 'Page not found',
  description: 'This page does not exist on the A.M. Reddy College website. Search the site or use one of the popular links.',
};

const popular = [
  ['Admissions', '/admissions'],
  ['Courses', '/courses'],
  ['Exam results', '/exams#results'],
  ['Notices', '/notices'],
  ['Documents', '/documents'],
  ['Contact', '/contact'],
];

export default function NotFound() {
  return (
    <section className="bp-grid min-h-[60vh] border-b border-line">
      <DocumentTitle title="Page not found | A.M. Reddy College, Narasaraopet" />
      <div className="mx-auto max-w-[900px] px-4 py-16 text-center lg:py-28">
        <p className="title-block text-accent">Error 404</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-6xl">We couldn&apos;t find that page.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
          The link may be old or mistyped. Our website was redesigned, so some pages have new addresses. Search for what you need, or pick one of these.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SearchButton />
          <Link href="/" className="inline-flex h-12 items-center gap-2 rounded-md border border-ink-700 px-6 font-semibold hover:bg-ink-50">
            <Home className="h-5 w-5" aria-hidden="true" /> Go to home page
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center">
          {popular.map(([t, href]) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center justify-center rounded-md border border-line bg-surface px-4 py-2.5 font-semibold hover:border-ink-700">
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
