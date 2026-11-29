import 'server-only';
import { getLegacyPage } from '@/lib/content';

/**
 * Turns a department's migrated content (headings + lists + paragraphs, as the
 * old site had it) into structured data the department page can design:
 * overview, stats, vision, missions, facility groups, topic groups and the HoD.
 */

const segText = (segs = []) => segs.map((s) => s.text).join('').replace(/\s+/g, ' ').trim();

/** Group blocks under their headings: [{ title, blocks }]. Content before the first heading gets title ''. */
function groupByHeading(blocks) {
  const groups = [];
  let cur = { title: '', blocks: [] };
  for (const b of blocks) {
    if (b.t === 'h') {
      if (cur.title || cur.blocks.length) groups.push(cur);
      cur = { title: b.text.replace(/[:\s]+$/, '').trim(), blocks: [] };
    } else if (b.t !== 'img') cur.blocks.push(b);
  }
  if (cur.title || cur.blocks.length) groups.push(cur);
  return groups;
}

/** A list item written as "**Label:** text" → { label, segs }. */
export function splitLabel(segs) {
  if (segs[0]?.strong && segs.length > 1) {
    const label = segs[0].text.replace(/[:\s–-]+$/, '').trim();
    const rest = segs.slice(1).map((s, i) => (i === 0 ? { ...s, text: s.text.replace(/^\s*[:–-]\s*/, '') } : s));
    if (label && label.length <= 48 && segText(rest)) return { label, segs: rest };
  }
  const m = segText(segs).match(/^([A-Z][^:]{1,40}):\s+(.+)$/);
  if (m && segs.length === 1) return { label: m[1], segs: [{ ...segs[0], text: m[2] }] };
  return { label: null, segs };
}

const kind = (title) => {
  const t = title.toLowerCase();
  if (/vision/.test(t)) return 'vision';
  if (/mission/.test(t)) return 'mission';
  if (/infrastructure|facilit|laborator|labs|library|simulation/.test(t)) return 'facilities';
  if (/academic excellence|faculty strength|industry|pride|achievement|professional/.test(t)) return 'topics';
  return 'overview';
};

const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const num = (s) => (WORDS[s?.toLowerCase()] ?? s);

/** Headline numbers that are written in the department's own text. */
function extractStats(text, labCount) {
  const stats = [];
  const find = (re, label) => {
    const m = text.match(re);
    if (m) stats.push({ value: String(num(m[1])), label });
  };
  find(/(\d+\+?)\s+Doctorates/i, 'Ph.D. faculty');
  find(/(\d+\+?)\s+Postgraduates/i, 'M.Tech. faculty');
  const labs = text.match(/\b(\d+|two|three|four|five|six|seven|eight|nine|ten)\s+(?:state-of-the-art[^.]{0,40}?|computer\s+)?lab(?:oratorie)?s\b/i);
  if (labs) stats.push({ value: String(num(labs[1])), label: 'Labs' });
  else if (labCount >= 3) stats.push({ value: String(labCount), label: 'Labs' });
  find(/(\d+)\s+(?:high-performance\s+computer\s+)?systems/i, 'Computers');
  find(/(\d+\+?)\s+research publications/i, 'Research papers');
  find(/(\d+\+?)\s+patents/i, 'Patents');
  return stats;
}

/** Paragraphs and lists in their original order (an intro sentence stays above its list). */
function orderedParts(blocks) {
  return blocks
    .filter((b) => b.t === 'p' || b.t === 'ul' || b.t === 'ol')
    .map((b) => (b.t === 'p' ? { type: 'p', segs: b.segs } : { type: 'list', items: b.items.map(splitLabel) }));
}

function readAbout(blocks) {
  const groups = groupByHeading(blocks);
  const out = { lead: [], paragraphs: [], points: [], vision: null, missions: [], facilities: [], topics: [] };
  let first = true;
  for (const g of groups) {
    const k = g.title ? kind(g.title) : 'overview';
    const paras = g.blocks.filter((b) => b.t === 'p').map((b) => b.segs);
    const items = g.blocks.filter((b) => b.t === 'ul' || b.t === 'ol').flatMap((b) => b.items);
    if (k === 'overview') {
      for (const p of paras) (first && !out.lead.length ? out.lead : out.paragraphs).push(p);
      out.points.push(...items.map(splitLabel));
    } else if (k === 'vision') {
      out.vision = out.vision || paras[0] || items[0] || null;
    } else if (k === 'mission') {
      const list = items.length ? items : paras;
      out.missions.push(...list.map((segs) => segs.map((s, i) => (i === 0 ? { ...s, strong: false, text: s.text.replace(/^\s*M\d+\s*:\s*/i, '') } : s)).filter((s) => s.text.trim())));
    } else {
      // A group is "lab list" style when its items are short names without labels.
      const parts = items.map(splitLabel);
      const labs = parts.every((p) => !p.label) && parts.length >= 2 && parts.every((p) => segText(p.segs).length < 60);
      out[k].push({ title: g.title, paras, items: parts, labs, parts: orderedParts(g.blocks) });
    }
    first = false;
  }
  return out;
}

/** "Year of Passing: 2015", "Year of Award: 2007" or "Year of Passing: Oct-23". */
const YEAR = /Year of (?:Passing|Award)\s*:?\s*([A-Za-z]{3,9}[-\s]?\d{2,4}|\d{4})/i;

function parseQualification(segs) {
  const text = segText(segs);
  const degree = segs[0]?.strong ? segs[0].text.trim().replace(/[–-]\s*$/, '').trim() : null;
  const year = text.match(YEAR)?.[1] || text.match(/\((?:[A-Za-z]+\s)?(\d{4})\s*[–-]\s*\d{4}\)/)?.[1] || null;
  const major = text.match(/Major\s*:\s*(.+?)(?=\s*Year of|$)/i)?.[1]?.trim() || null;
  let rest = degree ? text.slice(text.indexOf(degree) + degree.length) : text;
  rest = rest.replace(/Major\s*:.+?(?=Year of|$)/i, '').replace(YEAR, '').replace(/^[\s–,-]+|[\s–,-]+$/g, '');
  return { degree: degree || rest, place: degree ? rest : '', major, year };
}

function readHod(blocks) {
  const table = blocks.find((b) => b.t === 'table' && b.rows[0]?.length === 2);
  const f = Object.fromEntries((table?.rows || []).map((r) => [segText(r[0]).toLowerCase(), segText(r[1])]));
  const groups = groupByHeading(blocks.filter((b) => b !== table));
  const hod = {
    name: (f['name of hod'] || '').replace(/^(Dr|Mr|Mrs|Ms|Prof)\.(?=\S)/, '$1. '),
    qualification: f.qualification?.replace(/[,\s]+$/, '').replace(/,(?=\S)/g, ', '),
    experience: f.experience,
    education: [],
    profile: [],
    statement: null,
    sections: [],
  };
  for (const g of groups) {
    const paras = g.blocks.filter((b) => b.t === 'p').map((b) => b.segs);
    const items = g.blocks.filter((b) => b.t === 'ul' || b.t === 'ol').flatMap((b) => b.items);
    if (!paras.length && !items.length) continue;
    const t = g.title.toLowerCase();
    if (/qualification/.test(t) && items.length) hod.education = items.map(parseQualification);
    else if (/profile/.test(t) && paras.length) hod.profile.push(...paras);
    else if (/vision statement/.test(t) && paras.length) hod.statement = paras[0];
    else hod.sections.push({ title: g.title, paras, items: items.map(splitLabel), parts: orderedParts(g.blocks) });
  }
  return hod;
}

export function getDepartmentContent(slug) {
  const page = getLegacyPage(`/departments/${slug}/`);
  const aboutBlocks = page?.sources.find((s) => /about-department/.test(s.oldPath))?.blocks || [];
  const hodBlocks = page?.sources.find((s) => /hod\.php/.test(s.oldPath))?.blocks || [];
  const about = readAbout(aboutBlocks);

  const allText = aboutBlocks.map((b) => (b.t === 'p' ? segText(b.segs) : b.items ? b.items.map(segText).join('. ') : '')).join(' ');
  const labCount = about.facilities.filter((g) => g.labs && /lab/i.test(g.title)).reduce((n, g) => n + g.items.length, 0);
  const established = allText.match(/(?:established|started functioning|since)[^.]{0,60}?\b((?:19|20)\d{2})\b/i)?.[1] || null;

  return {
    ...about,
    established,
    stats: extractStats(allText, labCount),
    hod: hodBlocks.length ? readHod(hodBlocks) : null,
  };
}
