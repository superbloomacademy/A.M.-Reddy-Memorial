/**
 * Points every old-site URL in content/redirects.json straight at its new,
 * flat address (one redirect hop, no chains). Re-run after changing
 * content/pages.js:  node scripts/remap-redirects.mjs
 *
 * Each entry keeps `key` (the migrated-content key) so the mapping can be rebuilt.
 */
import fs from 'node:fs';
import { buildUrlMap } from '../content/pages.js';
import { departments } from '../content/site.js';

const file = new URL('../content/redirects.json', import.meta.url);
const pages = JSON.parse(fs.readFileSync(new URL('../content/legacy/pages.json', import.meta.url)));
const map = buildUrlMap();
for (const d of departments) map[`/departments/${d.slug}/`] = `/courses/${d.slug}`;

const unmapped = Object.keys(pages).filter((k) => !map[k]);
if (unmapped.length) console.warn('Migrated pages with no new home:', unmapped);

const redirects = JSON.parse(fs.readFileSync(file));
const out = redirects.map((r) => {
  const key = r.key || r.destination;
  // Exact match, else the nearest parent that has a home (/committees/cultural/ → /committees).
  let destination = null;
  let probe = key.split('?')[0];
  while (!destination && probe.length > 1) {
    destination = map[probe];
    probe = probe.replace(/[^/]+\/$/, '');
  }
  if (!destination && key !== '/') console.warn('No new URL for', r.source, '→', key);
  return { source: r.source, key, destination: destination || '/' };
});
fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
console.log(`Remapped ${out.length} redirects.`);
