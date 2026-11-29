/**
 * Converts the crawled pages of the old amreddyengineering.ac.in site into
 * structured JSON content for the new Next.js site.
 *
 * Usage: node scripts/extract-legacy.mjs ../docs/data/legacy-html
 * Output: content/legacy/pages.json, content/legacy/images.json
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SRC = process.argv[2];
const ROOT = path.resolve(import.meta.dirname, '..');
const OLD = 'https://amreddyengineering.ac.in/';
if (!SRC) throw new Error('Pass the legacy HTML folder');

// ---------- inputs ----------
const sizes = {};
for (const l of fs.readFileSync(path.join(ROOT, 'scripts/pdfstat.txt'), 'utf8').split('\n')) {
  const p = l.trim().split(' ');
  if (p.length < 3) continue;
  sizes[p.slice(2).join(' ')] = { status: +p[0], bytes: +p[1] || 0 };
}

const mapping = {};
const csvRows = fs.readFileSync(path.join(ROOT, 'scripts/content-inventory.csv'), 'utf8').replace(/^﻿/, '').split('\n').slice(1);
for (const r of csvRows) {
  const cells = [...r.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
  if (cells.length >= 6) mapping[cells[0].replace(/^\//, '')] = cells[5];
}

// ---------- helpers ----------
const clean = (s) => (s || '').replace(/\s+/g, ' ').replace(/\s([,.;:])/g, '$1').trim();

function resolveUrl(href, pagePath) {
  if (!href) return null;
  href = href.trim();
  if (/^(mailto:|tel:)/i.test(href)) return href;
  if (/^javascript:|^#/.test(href)) return null;
  try {
    const u = new URL(href, OLD + pagePath);
    return u.href;
  } catch {
    return null;
  }
}

function toLocal(url) {
  // Internal .php link -> new site path
  if (!url || !url.startsWith(OLD)) return url;
  const rel = decodeURI(url.slice(OLD.length)).split('#')[0].split('?')[0];
  if (rel === '' || rel === 'index.php') return '/';
  if (mapping[rel]) return mapping[rel];
  return url; // assets etc. stay on old host until migrated
}

const isPdf = (u) => /\.pdf($|[?#])/i.test(u || '');
const relAsset = (u) => (u && u.startsWith(OLD) ? decodeURI(u.slice(OLD.length)) : null);

function docFor(url, title) {
  const rel = relAsset(url);
  const info = rel ? sizes[rel] : undefined;
  return {
    title: clean(title).replace(/\b(View PDF|Download|View|Click here|PDF)\b/gi, '').replace(/\s+/g, ' ').trim() || path.basename(rel || url, '.pdf').replace(/[-_]+/g, ' '),
    href: url,
    bytes: info?.bytes || 0,
    broken: info ? info.status !== 200 : false,
  };
}

const SKIP = new Set(['script', 'style', 'noscript', 'svg', 'form', 'button', 'input', 'select', 'textarea', 'iframe', 'video', 'nav', 'header', 'footer']);
const images = new Set();

function inline($, el, pagePath) {
  // -> array of segments {text, href?, strong?}
  const out = [];
  const visit = (node, ctx) => {
    if (node.type === 'text') {
      const t = node.data.replace(/\s+/g, ' ');
      if (t) out.push({ text: t, ...ctx });
      return;
    }
    if (node.type !== 'tag' || SKIP.has(node.name)) return;
    let next = ctx;
    if (node.name === 'a') {
      const u = toLocal(resolveUrl($(node).attr('href'), pagePath));
      if (u) next = { ...ctx, href: u };
    }
    if (node.name === 'strong' || node.name === 'b') next = { ...next, strong: true };
    if (node.name === 'br') out.push({ text: ' ' });
    for (const c of node.children || []) visit(c, next);
  };
  for (const c of el.children || []) visit(c, {});
  // merge + trim
  const merged = [];
  for (const s of out) {
    const last = merged[merged.length - 1];
    if (last && last.href === s.href && last.strong === s.strong) last.text += s.text;
    else merged.push({ ...s });
  }
  for (const s of merged) s.text = s.text.replace(/\s+/g, ' ');
  if (merged.length) {
    merged[0].text = merged[0].text.trimStart();
    merged[merged.length - 1].text = merged[merged.length - 1].text.trimEnd();
  }
  return merged.filter((s) => s.text !== '');
}

const segText = (segs) => clean(segs.map((s) => s.text).join(''));

function extract(file) {
  const html = fs.readFileSync(path.join(SRC, file), 'utf8');
  const $ = cheerio.load(html);
  const pagePath = file.replace(/\.html$/, '').replace(/_/g, '/').replace('campus-life/non/technical/events', 'campus-life/non_technical_events');
  const title = clean($('main .breadcrumbs h2').first().text()) || clean($('title').text()).split('::')[0].trim();
  const blocks = [];
  const seenDocs = new Set();

  const pushDoc = (d) => {
    if (seenDocs.has(d.href)) return;
    seenDocs.add(d.href);
    const last = blocks[blocks.length - 1];
    if (last && last.t === 'docs') last.items.push(d);
    else blocks.push({ t: 'docs', items: [d] });
  };

  const walk = (el) => {
    if (el.type === 'text') {
      const t = clean(el.data);
      if (t.length > 40) blocks.push({ t: 'p', segs: [{ text: t }] });
      return;
    }
    if (el.type !== 'tag') return;
    const $el = $(el);
    const tag = el.name;
    const cls = $el.attr('class') || '';
    if (SKIP.has(tag) || /breadcrumbs|sidebar|side-menu|sidemenu|list-group|nav-tabs|modal/.test(cls)) return;
    if ($el.attr('aria-hidden') === 'true') return;

    if (/^h[1-6]$/.test(tag)) {
      const text = clean($el.text());
      // Some old pages wrap whole sections in a heading tag: treat those as containers.
      if (text.length <= 160) {
        if (text) blocks.push({ t: 'h', level: Math.max(2, Math.min(4, +tag[1])), text });
        return;
      }
    }
    if (tag === 'img') {
      const src = resolveUrl($el.attr('src'), pagePath);
      if (src && src.startsWith(OLD) && !/logo|icon|favicon/i.test(src)) {
        images.add(relAsset(src));
        // After images are downloaded (public/legacy), drop ones that were broken on the old site.
        const local = path.join(ROOT, 'public/legacy', relAsset(src));
        if (fs.existsSync(path.join(ROOT, 'public/legacy')) && !fs.existsSync(local)) return;
        blocks.push({ t: 'img', src: '/legacy/' + relAsset(src), alt: clean($el.attr('alt')) || title });
      }
      return;
    }
    if (tag === 'table') {
      const rows = [];
      let head = null;
      $el.find('tr').each((i, tr) => {
        const cells = $(tr).children('th,td').toArray().map((c) => {
          const pdfA = $(c).find('a[href]').toArray().find((a) => isPdf($(a).attr('href')));
          const segs = inline($, c, pagePath);
          if (pdfA) {
            const u = resolveUrl($(pdfA).attr('href'), pagePath);
            const d = docFor(u, segText(segs) || 'Document');
            return [{ text: segText(segs) || 'Download', href: u, doc: true, bytes: d.bytes }];
          }
          return segs;
        });
        if (!cells.length) return;
        if (!head && $(tr).children('th').length && rows.length === 0) head = cells.map(segText);
        else rows.push(cells);
      });
      if (rows.length || head) blocks.push({ t: 'table', head, rows });
      return;
    }
    if (tag === 'ul' || tag === 'ol') {
      const lis = $el.children('li').toArray();
      if (!lis.length) return;
      const links = lis.map((li) => $(li).find('a[href]').toArray());
      // pure navigation lists (every item a single internal .php link) are dropped
      const isNav = lis.every((li, i) => links[i].length === 1 && /\.php/.test($(links[i][0]).attr('href') || '') && clean($(li).text()) === clean($(links[i][0]).text()));
      if (isNav) return;
      const docOnly = lis.every((li, i) => links[i].length >= 1 && links[i].every((a) => isPdf($(a).attr('href'))));
      if (docOnly) {
        lis.forEach((li, i) => {
          const u = resolveUrl($(links[i][0]).attr('href'), pagePath);
          pushDoc(docFor(u, clean($(li).text())));
        });
        return;
      }
      const items = lis.map((li) => inline($, li, pagePath)).filter((s) => s.length);
      if (items.length) blocks.push({ t: tag, items });
      return;
    }
    if (tag === 'p') {
      const as = $el.find('a[href]').toArray();
      if (as.length === 1 && isPdf($(as[0]).attr('href')) && clean($el.text()).length < 160) {
        pushDoc(docFor(resolveUrl($(as[0]).attr('href'), pagePath), clean($el.text())));
        return;
      }
      $el.find('img').each((i, im) => walk(im));
      const segs = inline($, el, pagePath);
      if (segText(segs)) blocks.push({ t: 'p', segs });
      return;
    }
    if (tag === 'a') {
      const u = resolveUrl($el.attr('href'), pagePath);
      if (isPdf(u)) {
        const card = $el.closest('[data-title], .document-card, .card, li, td');
        const label = clean($el.text());
        const t = label && !/^(view( pdf)?|download|click here|pdf)$/i.test(label) ? label : clean(card.find('h3,h4,h5,h6,strong').first().text()) || card.attr('data-title') || '';
        pushDoc(docFor(u, t));
        return;
      }
    }
    // Bootstrap tab panes: use the tab button label (often an academic year) as a heading
    if (/tab-pane/.test(cls)) {
      const lb = $el.attr('aria-labelledby');
      const label = lb ? clean($(`#${lb.replace(/([.:])/g, '\\$1')}`).text()) : '';
      if (label) blocks.push({ t: 'h', level: 3, text: label });
    }
    // Generic container: if it wraps a single PDF with little text, treat as a document card
    if (['div', 'section', 'article', 'li'].includes(tag)) {
      const pdfAs = $el.find('a[href]').toArray().filter((a) => isPdf($(a).attr('href')));
      const pdfs = [...new Set(pdfAs.map((a) => resolveUrl($(a).attr('href'), pagePath)))];
      const hasBlocks = $el.find('p,ul,ol,table,h2,h3').length > 0;
      if (pdfs.length === 1 && !hasBlocks && clean($el.text()).length < 220) {
        const date = clean($el.find('.date').first().text());
        const linkText = clean($(pdfAs[0]).text());
        const heading = clean($el.find('h4,h5,h6,strong,.document-title').first().text());
        const d = docFor(pdfs[0], heading || (linkText && !/^(view( pdf)?|download|pdf)$/i.test(linkText) ? linkText : clean($el.text())));
        if (date) d.date = date;
        pushDoc(d);
        return;
      }
    }
    for (const c of el.children || []) walk(c);
  };

  const main = $('main').first();
  for (const c of (main[0] || $('body')[0]).children || []) walk(c);

  // remove duplicate leading heading equal to title
  while (blocks.length && blocks[0].t === 'h' && blocks[0].text.toLowerCase() === title.toLowerCase()) blocks.shift();
  return { oldPath: pagePath, title: title.replace(/&amp;/g, '&'), blocks };
}

// ---------- run ----------
const pages = {};
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith('.html'))) {
  if (f === 'index.php.html') continue; // home page is custom-built
  const page = extract(f);
  const target = (mapping[page.oldPath] || '').split(/[#?]/)[0];
  if (!target || target === '/') continue;
  pages[target] ??= { path: target, title: page.title, sources: [] };
  const sig = JSON.stringify(page.blocks);
  if (!pages[target].sources.some((s) => JSON.stringify(s.blocks) === sig)) pages[target].sources.push(page);
}

fs.writeFileSync(path.join(ROOT, 'content/legacy/pages.json'), JSON.stringify(pages, null, 1));
fs.writeFileSync(path.join(ROOT, 'content/legacy/images.json'), JSON.stringify([...images].filter(Boolean).sort(), null, 1));
const nBlocks = Object.values(pages).reduce((a, p) => a + p.sources.reduce((b, s) => b + s.blocks.length, 0), 0);
const nDocs = Object.values(pages).reduce((a, p) => a + p.sources.reduce((b, s) => b + s.blocks.filter((x) => x.t === 'docs').reduce((c, x) => c + x.items.length, 0), 0), 0);
console.log(`pages ${Object.keys(pages).length}, blocks ${nBlocks}, docs ${nDocs}, images ${images.size}`);
