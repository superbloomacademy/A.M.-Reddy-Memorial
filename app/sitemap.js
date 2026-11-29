import { SITE_URL, departments } from '@/content/site';
import { PAGES } from '@/content/pages';

const OTHER = ['/', '/placements', '/notices', '/enquire', '/documents', '/contact', '/privacy-policy', '/terms', '/accessibility'];

export default function sitemap() {
  const paths = [...OTHER, ...Object.values(PAGES).map((p) => p.href), ...departments.map((d) => `/courses/${d.slug}`)];
  const now = new Date();
  return [...new Set(paths)].map((p) => ({
    url: SITE_URL + (p === '/' ? '' : p),
    lastModified: now,
    changeFrequency: p === '/' || p === '/notices' ? 'daily' : 'monthly',
    priority: p === '/' ? 1 : /^\/(admissions|courses|enquire)/.test(p) ? 0.9 : 0.6,
  }));
}
