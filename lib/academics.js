import 'server-only';
import { assetHref, getLegacyPage, isBrokenDoc } from '@/lib/content';
import { splitLabel } from '@/lib/department';

/**
 * Academics content from the migrated pages, shaped for the design:
 * calendar timeline + PDFs, library, AMRIF, MoUs, Board of Studies,
 * Academic Council and the feedback system.
 */

const segText = (segs = []) => segs.map((s) => s.text).join('').replace(/\s+/g, ' ').trim();
const blocksOf = (key) => getLegacyPage(key)?.sources.flatMap((s) => s.blocks) || [];
const yearOf = (s) => {
  const m = (s || '').match(/(20\d\d)\s*[-–]\s*(20)?(\d\d)/);
  return m ? `${m[1]}-${m[3]}` : '';
};

function doc(title, href, bytes) {
  const h = assetHref(href);
  return { title: title.replace(/\s+/g, ' ').trim(), href: h, bytes: bytes || 0, broken: isBrokenDoc(h), year: yearOf(title) || yearOf(href) };
}

/** Docs under each heading of a page: { heading: [doc] }. Links inside lists count too. */
function docsByHeading(key) {
  const out = {};
  let h = '';
  for (const b of blocksOf(key)) {
    if (b.t === 'h') h = b.text.trim();
    if (b.t === 'docs') (out[h] ||= []).push(...b.items.map((d) => doc(d.title, d.href, d.bytes)));
    if (b.t === 'ul' || b.t === 'ol')
      for (const it of b.items) {
        const link = it.find((s) => s.href && /\.pdf/i.test(s.href));
        if (link) (out[h] ||= []).push(doc(segText(it), link.href, link.bytes));
      }
  }
  return out;
}

/* ---------------------------------------------------------------- calendar */

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDate(s) {
  const m = (s || '').trim().match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  return m ? `${+m[1]} ${MON[+m[2] - 1]} ${m[3]}` : (s || '').trim().replace(/^-$/, '');
}

function readCalendar() {
  const blocks = blocksOf('/academics/calendars/');
  const headings = blocks.filter((b) => b.t === 'h' && b.level >= 4).map((b) => b.text.trim());
  const tables = blocks.filter((b) => b.t === 'table');
  const semesters = tables.map((t, i) => ({
    title: `Semester ${i + 1}`,
    rows: t.rows
      .map((r) => r.map(segText))
      .filter((r) => r[0])
      .map(([what, from, to, duration]) => ({
        what: what.replace(/Practical's/, 'Practicals'),
        from: fmtDate(from),
        to: fmtDate(to),
        duration: (duration || '').replace(/^-$/, ''),
        kind: /exam/i.test(what) ? 'exam' : /vacation|holiday/i.test(what) ? 'break' : /commencement|induction/i.test(what) ? 'start' : 'class',
      })),
  }));
  const pdfs = docsByHeading('/academics/calendars/');
  return {
    batch: headings[0] || '',
    title: headings[1] || '',
    semesters,
    groups: ['Diploma', 'B.Tech', 'M.Tech', 'MBA'].map((k) => ({ key: k, label: k, docs: pdfs[k] || [] })).filter((g) => g.docs.length),
  };
}

/* ---------------------------------------------------------------- library */

function readLibrary() {
  const blocks = blocksOf('/academics/library/');
  const paras = blocks.filter((b) => b.t === 'p').map((b) => segText(b.segs));
  const quote = paras.find((p) => /^["“]/.test(p))?.replace(/^["“]|["”]$/g, '') || null;
  const text = paras.find((p) => !/^["“]/.test(p)) || '';
  const n = (re) => text.match(re)?.[1];
  const nat = n(/(\d+)\s*-?\s*National Journals/i);
  const intl = n(/(\d+)\s*-?\s*International journals/i);
  const stats = [
    n(/collection of ([\d,]+) books/i) && { value: n(/collection of ([\d,]+) books/i), label: 'Books' },
    n(/([\d,]+) titles/i) && { value: n(/([\d,]+) titles/i), label: 'Titles' },
    n(/access ([\d,]+) e-journals/i) && { value: Number(n(/access ([\d,]+) e-journals/i)).toLocaleString('en-IN'), label: 'E-journals', note: 'via DELNET' },
    nat && intl && { value: String(+nat + +intl), label: 'Print journals', note: `${nat} national · ${intl} international` },
  ].filter(Boolean);
  // Plain-language summary without the numbers already shown as stats.
  const summary = text.split(/(?<=\.)\s+/).filter((s) => !/\d/.test(s)).join(' ');
  return { quote, summary, stats, photos: blocks.filter((b) => b.t === 'img').map((b) => b.src) };
}

/* ---------------------------------------------------------------- AMRIF */

function readAmrif() {
  const out = { about: [], vision: null, missions: [] };
  let h = '';
  for (const b of blocksOf('/research/incubation-centre/')) {
    if (b.t === 'h') h = b.text.toLowerCase();
    else if (b.t === 'p') (/vision/.test(h) ? (out.vision ||= b.segs) : out.about.push(b.segs));
    else if (b.items && /mission/.test(h)) out.missions.push(...b.items.map(splitLabel));
  }
  return out;
}

/* ---------------------------------------------------------------- the rest */

function readCollaborations() {
  const g = docsByHeading('/academics/collaborations/');
  return { academic: g[''] || [], industry: g.Industry || [] };
}

/** "Department of ComputerScience- BoS" → "Computer Science"; "Electronics&Comm" → "Electronics & Comm". */
const tidyDept = (t) =>
  t
    .replace(/^Department of\s*/i, '')
    .replace(/\s*-\s*BoS$/i, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Za-z])&([A-Z][a-z])/g, '$1 & $2')
    .replace(/(\w)\(/g, '$1 (')
    .replace(/-SEM(\d)/i, ' · Semester $1')
    .replace(/-(SD|TE)$/, (m, x) => (x === 'SD' ? ' · Structural Design' : ' · Transportation Engg.'));

function readBos() {
  const tabs = [
    ['btech', 'B.Tech', '/academics/board-of-studies/btech/'],
    ['mtech', 'M.Tech', '/academics/board-of-studies/mtech/'],
  ];
  return tabs
    .map(([key, label, page]) => {
      const byYear = docsByHeading(page);
      const years = Object.keys(byYear).sort().reverse();
      return { key, label, docs: years.flatMap((y) => byYear[y].map((d) => ({ ...d, title: tidyDept(d.title), group: y }))) };
    })
    .filter((t) => t.docs.length);
}

function readCouncil() {
  const blocks = blocksOf('/academics/academic-council/');
  return {
    objectives: blocks.filter((b) => b.t === 'ul' || b.t === 'ol').flatMap((b) => b.items.map(splitLabel)),
    meetings: blocks.filter((b) => b.t === 'docs').flatMap((b) => b.items.map((d) => doc(d.title, d.href, d.bytes))),
  };
}

function readFeedback() {
  const table = blocksOf('/academics/feedback/').find((b) => b.t === 'table');
  const groups = [];
  for (const row of table?.rows || []) {
    const cells = row.filter((c) => segText(c));
    const link = cells[cells.length - 1].find((s) => s.href);
    if (cells.length > 1) groups.push({ title: segText(cells[0]), docs: [] });
    if (link && groups.length) groups[groups.length - 1].docs.push(doc(segText(cells[cells.length - 1]).replace(/^Academic Year\s*/i, ''), link.href, link.bytes));
  }
  return groups;
}

export function getAcademics() {
  return {
    calendar: readCalendar(),
    library: readLibrary(),
    amrif: readAmrif(),
    collaborations: readCollaborations(),
    bos: readBos(),
    council: readCouncil(),
    feedback: readFeedback(),
  };
}
