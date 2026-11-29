import 'server-only';
import legacyPages from '@/content/legacy/pages.json';
import redirectMap from '@/content/redirects.json';
import brokenDocs from '@/content/broken-documents.json';
import { DOCS_BASE, departments } from '@/content/site';
import { PAGES, buildUrlMap } from '@/content/pages';

const OLD = 'https://amreddyengineering.ac.in/';

/** Migrated-content key → new flat URL ('/about/vision-mission/' → '/about#vision-mission'). */
const URL_MAP = buildUrlMap();
for (const d of departments) URL_MAP[`/departments/${d.slug}/`] = `/courses/${d.slug}`;

/** Old-site page URL ('about-hei/vision-mission.php') → new URL. */
const OLD_PAGE_MAP = Object.fromEntries(redirectMap.map((r) => [r.source.replace(/^\//, ''), r.destination]));

export function urlFor(key) {
  return URL_MAP[key] || null;
}

/** Old-site asset URLs (PDFs) are served from DOCS_BASE until migrated to storage. */
export function assetHref(href) {
  if (!href) return href;
  if (href.startsWith(OLD + 'assets/')) return DOCS_BASE.replace(/\/$/, '') + '/' + href.slice(OLD.length);
  if (href.startsWith('/assets/')) return DOCS_BASE.replace(/\/$/, '') + encodeURI(href);
  if (href.startsWith(OLD)) {
    const rest = href.slice(OLD.length).split(/[?#]/)[0];
    return OLD_PAGE_MAP[rest] || '/'; // link to an old page: send it straight to its new home
  }
  if (href.startsWith('/') && !href.startsWith('/legacy/')) {
    // Migrated content links to content keys ('/academics/calendars/#x'); resolve to the flat URL.
    // Old in-page anchors are dropped: headings inside sections now carry section-prefixed ids.
    const path = href.split(/[?#]/)[0];
    const mapped = URL_MAP[path.endsWith('/') ? path : path + '/'];
    if (mapped) return mapped;
  }
  return href;
}

const BROKEN = new Set(brokenDocs.paths);
const DOCS_ORIGIN = DOCS_BASE.replace(/\/$/, '');

/** True for a (resolved) document link whose file is missing on the server. */
export function isBrokenDoc(href) {
  return !!href && BROKEN.has(href.startsWith(DOCS_ORIGIN) ? href.slice(DOCS_ORIGIN.length) : href);
}

export function getLegacyPage(key) {
  return legacyPages[key] || null;
}

const segText = (segs = []) => segs.map((s) => s.text).join('');

/** Template filler left on the old site ("Lorem ipsum…") is never shown. */
const isPlaceholder = (b) => b.t === 'p' && /lorem ipsum|dolor sit amet/i.test(segText(b.segs));

function cleanTitle(t = '') {
  return t.split(' | ')[0].trim();
}

/** Content blocks for a section: each source page in order, with its own sub-heading when there are several. */
export function sectionBlocks(section) {
  const keys = section.from || [];
  const out = [];
  for (const key of keys) {
    const page = legacyPages[key];
    if (!page) continue;
    const blocks = page.sources.flatMap((s, i) => (page.sources.length > 1 && i > 0 ? [{ t: 'h', level: 3, text: cleanTitle(s.title) }, ...s.blocks] : s.blocks));
    const real = blocks.filter((b) => !isPlaceholder(b));
    if (!real.some((b) => b.t !== 'h')) continue; // nothing but headings: skip
    if (keys.length > 1) out.push({ t: 'h', level: 3, text: cleanTitle(page.title) });
    out.push(...real);
  }
  return out;
}

export function formatBytes(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1048576).toFixed(bytes > 10 * 1048576 ? 0 : 1)} MB`;
}

/** Every document (PDF) linked anywhere in the migrated content. */
export function allDocuments() {
  const map = new Map();
  for (const page of Object.values(legacyPages)) {
    for (const src of page.sources) {
      let heading = '';
      for (const b of src.blocks) {
        if (b.t === 'h') heading = b.text;
        if (b.t === 'docs') {
          for (const d of b.items) add(d.href, d.title, d.bytes, d.date, heading, page);
        }
        if (b.t === 'table') {
          for (const row of b.rows) {
            const rowLabel = row.map(segText).filter((t) => t && t.length < 140)[0] || '';
            for (const cell of row) for (const s of cell) if (s.doc) add(s.href, /^(download|view)/i.test(s.text) ? rowLabel : s.text, s.bytes, null, heading, page);
          }
        }
      }
    }
  }
  function add(href, title, bytes, date, heading, page) {
    if (!href || map.has(href)) return;
    const file = decodeURIComponent(href.split('/').pop() || '');
    const year = (file.match(/20\d\d[-_](20)?\d\d/) || title.match(/20\d\d[-–](20)?\d\d/) || [])[0]?.replace('_', '-') || (date ? date.slice(-4) : '');
    map.set(href, {
      title: (title || file).trim(),
      href: assetHref(href),
      bytes: bytes || 0,
      date: date || null,
      year,
      group: (heading || cleanTitle(page.title)).slice(0, 120),
      section: cleanTitle(page.title),
      page: urlFor(page.path),
      category: categoryFor(page.path),
    });
  }
  return [...map.values()].filter((d) => !isBrokenDoc(d.href)); // missing files are not listed
}

function categoryFor(path) {
  if (path.includes('/naac/ssr')) return 'NAAC SSR';
  if (path.includes('/naac/dvv')) return 'NAAC DVV';
  if (path.includes('aicte')) return 'AICTE';
  if (path.includes('board-of-studies')) return 'Board of Studies';
  if (path.includes('calendars')) return 'Academic calendars';
  if (path.includes('/examinations/')) return 'Examinations';
  if (path.includes('/notices/')) return 'Notices';
  if (path.includes('collaborations')) return 'MoUs & collaborations';
  if (path.includes('feedback')) return 'Feedback';
  if (path.includes('/programs/')) return 'Syllabus';
  if (path.includes('/accreditation/') || path.includes('/disclosures/')) return 'Accreditation & disclosures';
  return 'Other';
}

/** Notices with dates (from the old "Circulars & Notices" page), newest first. */
export function getNotices() {
  const page = legacyPages['/notices/'];
  if (!page) return [];
  const items = [];
  for (const src of page.sources) for (const b of src.blocks) if (b.t === 'docs') items.push(...b.items);
  const toTime = (d) => {
    const m = (d || '').match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
    return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : 0;
  };
  return items
    .map((n) => ({ ...n, href: assetHref(n.href), time: toTime(n.date) }))
    .sort((a, b) => b.time - a.time);
}

const EXTRA_PAGES = [
  ['/placements', 'Placements', 'Training, placement record and recruiters.'],
  ['/notices', 'Notices', 'Circulars and announcements, newest first.'],
  ['/contact', 'Contact', 'Phone numbers, email, address and directions.'],
  ['/enquire', 'Admission enquiry', 'Send an enquiry and our team will call you back.'],
  ['/documents', 'Document library', 'Search every published document.'],
];

/** Compact search index: pages, their sections, departments and documents. */
export function searchIndex() {
  const items = [];
  for (const page of Object.values(PAGES)) {
    items.push({ type: 'page', href: page.href, title: page.title, section: 'Page', text: page.intro });
    for (const s of page.sections) {
      const first = sectionBlocks(s).find((b) => b.t === 'p');
      items.push({ type: 'page', href: `${page.href}#${s.id}`, title: s.title, section: page.title, text: first ? segText(first.segs).slice(0, 220) : '' });
    }
  }
  for (const [href, title, text] of EXTRA_PAGES) items.push({ type: 'page', href, title, section: 'Page', text });
  for (const d of departments) items.push({ type: 'page', href: `/courses/${d.slug}`, title: d.name, section: 'Departments', text: d.short });
  const docs = allDocuments().map((d) => ({ type: 'doc', href: d.href, title: d.title, section: d.category, text: d.group, size: formatBytes(d.bytes) }));
  return [...items, ...docs];
}
