import 'server-only';
import { getLegacyPage } from '@/lib/content';
import { splitLabel } from '@/lib/department';

/**
 * Campus life content from the migrated pages, shaped for the design:
 * events (celebrations + technical events) and the NSS cell.
 */

const segText = (segs = []) => segs.map((s) => s.text).join('').replace(/\s+/g, ' ').trim();
const isFiller = (segs) => /lorem ipsum|dolor sit amet/i.test(segText(segs));
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "on 15th October 2026" → { label: '15 Oct 2026', time } */
function findDate(text, fallbackYear) {
  const m = text.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(January|February|March|April|May|June|July|August|September|October|November|December)[,]?\s+(\d{4})/i);
  if (m) {
    const mi = MONTHS.indexOf(m[2].toLowerCase());
    return { label: `${+m[1]} ${m[2].slice(0, 3)} ${m[3]}`, time: Date.UTC(+m[3], mi, +m[1]) };
  }
  const d = text.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/);
  if (d) return { label: `${+d[1]} ${MONTHS[+d[2] - 1].slice(0, 3).replace(/^./, (c) => c.toUpperCase())} ${d[3]}`, time: Date.UTC(+d[3], +d[2] - 1, +d[1]) };
  if (fallbackYear) return { label: fallbackYear, time: Date.UTC(+fallbackYear, 0, 1) };
  return { label: '', time: 0 };
}

/** First sentence, trimmed to a card-sized excerpt. */
function excerpt(text, max = 150) {
  const first = text.split(/(?<=[.!?])\s+/)[0] || text;
  return first.length > max ? first.slice(0, max).replace(/\s+\S*$/, '') + '…' : first;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);

export const CELEBRATION_KEYS = [
  '/campus-life/events/btech-freshers-day-2026/',
  '/campus-life/events/diploma-freshers-day-2026/',
  '/campus-life/events/dussehra-day-2026/',
  '/campus-life/events/krishna-janmashtami-day-2026/',
  '/campus-life/events/teachers-day-2026/',
];

export function getEvents() {
  const events = [];

  for (const key of CELEBRATION_KEYS) {
    const page = getLegacyPage(key);
    if (!page) continue;
    const blocks = page.sources.flatMap((s) => s.blocks);
    const paras = blocks.filter((b) => b.t === 'p' && !isFiller(b.segs)).map((b) => b.segs);
    const text = paras.map(segText).join(' ');
    const title = page.title.split(' | ')[0].replace(/\s*Celebrations?\s*/i, ' ').replace(/\s+/g, ' ').trim();
    events.push({
      id: `event-${key.split('/').filter(Boolean).pop()}`,
      kind: 'Celebration',
      title,
      date: findDate(text, title.match(/\b(20\d\d)\b/)?.[1]),
      excerpt: excerpt(text),
      paras,
      photos: blocks.filter((b) => b.t === 'img').map((b) => ({ src: b.src, alt: b.alt || title })),
    });
  }

  // Technical events: one page, one heading per event.
  const tech = getLegacyPage('/campus-life/events/');
  let cur = null;
  for (const b of tech?.sources.flatMap((s) => s.blocks) || []) {
    if (b.t === 'h') {
      cur = { title: b.text.replace(/["“”]/g, '').replace(/^Prestigious Launch of\s+/i, '').trim(), paras: [], photos: [] };
      events.push(cur);
    } else if (cur && b.t === 'p' && !isFiller(b.segs)) cur.paras.push(b.segs);
    else if (cur && b.t === 'img') cur.photos.push({ src: b.src, alt: cur.title });
  }
  for (const e of events.filter((x) => !x.kind)) {
    const text = e.paras.map(segText).join(' ');
    Object.assign(e, {
      id: `event-${slug(e.title)}`,
      kind: 'Technical',
      date: findDate(text, e.title.match(/\b(20\d\d)\b/)?.[1] || (e.title.match(/2K(\d\d)/i) ? `20${e.title.match(/2K(\d\d)/i)[1]}` : null)),
      excerpt: text ? excerpt(text) : '',
    });
  }

  return events.filter((e) => e.paras.length || e.photos.length).sort((a, b) => b.date.time - a.date.time);
}

export function getNss() {
  const page = getLegacyPage('/campus-life/nss/');
  const blocks = page?.sources.flatMap((s) => s.blocks) || [];
  const groups = [];
  let cur = null;
  for (const b of blocks) {
    if (b.t === 'h') groups.push((cur = { title: b.text.replace(/^\d+\.\s*/, '').replace(/[:\s]+$/, '').trim(), blocks: [] }));
    else if (cur) cur.blocks.push(b);
  }
  const find = (re) => groups.find((g) => re.test(g.title));
  const items = (g) => (g?.blocks || []).filter((b) => b.items).flatMap((b) => b.items).map(splitLabel);

  // Activities: headings from the old "NSS" page; the ones with a photo become highlights.
  const isCell = (g) => /^(purpose|functions|objectives|committee composition|meeting frequency|reporting)/i.test(g.title);
  const activities = groups.filter((g) => !isCell(g));
  const highlights = activities
    .filter((g) => g.blocks.some((b) => b.t === 'img'))
    .map((g) => ({
      title: g.title.replace(/!$/, ''),
      text: segText(g.blocks.find((b) => b.t === 'p')?.segs).replace(/^"|"$/g, ''),
      photo: g.blocks.find((b) => b.t === 'img'),
    }));

  return {
    purpose: find(/^purpose/i)?.blocks.find((b) => b.t === 'p')?.segs || null,
    objectives: items(find(/^objectives/i)),
    functions: items(find(/^functions/i)),
    committee: find(/committee composition/i)?.blocks.filter((b) => b.t === 'table') || [],
    meetings: items(find(/meeting frequency/i)),
    reporting: items(find(/reporting/i)),
    highlights,
    activities: activities.filter((g) => !g.blocks.some((b) => b.t === 'img')).map((g) => g.title.replace(/\s+/g, ' ')),
  };
}
