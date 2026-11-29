import InnerPage from '@/components/layout/InnerPage';
import DocumentRow from '@/components/ui/DocumentRow';
import { getNotices } from '@/lib/content';

export const metadata = {
  title: 'Notices & circulars',
  description: 'Latest notices, circulars and examination time tables from A.M. Reddy Memorial College of Engineering & Technology, Narasaraopet.',
  alternates: { canonical: '/notices' },
};

export default function NoticesPage() {
  const notices = getNotices();
  const byYear = notices.reduce((acc, n) => {
    const y = n.date?.slice(-4) || 'Earlier';
    (acc[y] ||= []).push(n);
    return acc;
  }, {});

  return (
    <InnerPage path="/notices" title="Notices & circulars" intro="Official circulars, examination time tables and announcements, newest first.">
      {Object.entries(byYear)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([year, items]) => (
          <section key={year} className="mb-12" aria-labelledby={`y${year}`}>
            <h2 id={`y${year}`} className="title-block border-b border-line pb-2 text-accent">
              § {year}
            </h2>
            <ul className="mt-2">
              {items.map((n, i) => (
                <DocumentRow key={n.href + i} doc={n} />
              ))}
            </ul>
          </section>
        ))}
    </InnerPage>
  );
}
