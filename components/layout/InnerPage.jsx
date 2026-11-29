import Link from 'next/link';
import { PageHero } from '@/components/ui/Blueprint';
import { Phone, Send } from 'lucide-react';

/** Standard single page: blueprint hero (Home › Title) + optional "On this page" list + content. */
export default function InnerPage({ path, title, intro, eyebrow, heroAside, children, toc = [], wide = false }) {
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: title, href: path }]} eyebrow={eyebrow} title={title} intro={intro} sheet={title}>
        {heroAside}
      </PageHero>
      <div className={`mx-auto grid max-w-[1320px] gap-10 px-4 py-12 lg:px-8 lg:py-16 ${wide ? '' : 'lg:grid-cols-12'}`}>
        {!wide && (
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="space-y-8 lg:sticky lg:top-28">
              {toc.length > 2 && (
                <nav aria-label="On this page" className="hidden lg:block">
                  <p className="title-block text-muted">On this page</p>
                  <ul className="mt-3 space-y-1 border-l border-line">
                    {toc.slice(0, 14).map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-muted hover:border-ribbon-600 hover:text-fg">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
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
            </div>
          </aside>
        )}
        <div className={`order-1 min-w-0 lg:order-2 ${wide ? '' : 'lg:col-span-9'}`}>{children}</div>
      </div>
    </>
  );
}
