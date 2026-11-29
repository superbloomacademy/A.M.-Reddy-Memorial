/**
 * Export form submissions to CSV, decrypting the protected fields.
 *
 *   node --env-file=.env.local scripts/export-submissions.mjs enquiries  > enquiries.csv
 *   node --env-file=.env.local scripts/export-submissions.mjs grievances > grievances.csv
 *   node --env-file=.env.local scripts/export-submissions.mjs upload <key>  > file.pdf
 *
 * Reads from Upstash Redis when KV_REST_API_URL / KV_REST_API_TOKEN are set
 * (get them from Vercel → Storage → your database → .env.local tab), else from .data/.
 * Needs the same DATA_ENCRYPTION_KEY the website uses. The CSV contains personal
 * data: keep it on a college computer and delete it when done.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';

const [what = 'enquiries', arg] = process.argv.slice(2);
const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = process.env.DATA_ENCRYPTION_KEY ? Buffer.from(process.env.DATA_ENCRYPTION_KEY, 'hex') : null;

function decrypt(v) {
  if (typeof v !== 'string' || !v.startsWith('enc:')) return v;
  if (!KEY) return '[encrypted: set DATA_ENCRYPTION_KEY]';
  const [, iv, tag, data] = v.split(':');
  const d = crypto.createDecipheriv('aes-256-gcm', KEY, Buffer.from(iv, 'base64'));
  d.setAuthTag(Buffer.from(tag, 'base64'));
  return Buffer.concat([d.update(Buffer.from(data, 'base64')), d.final()]).toString('utf8');
}

async function redis(...cmd) {
  const res = await fetch(URL.replace(/\/$/, ''), {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd.map(String)),
  });
  const out = await res.json();
  if (out.error) throw new Error(out.error);
  return out.result;
}

if (what === 'upload') {
  if (!arg) throw new Error('Usage: export-submissions.mjs upload <key>');
  const b64 = URL ? decrypt(await redis('GET', `amrn:upload:${arg}`)) : fs.readFileSync(`.data/grievance-uploads/${arg}`).toString('base64');
  process.stdout.write(Buffer.from(b64, 'base64'));
  process.exit(0);
}

const lines = URL ? await redis('LRANGE', `amrn:${what}`, 0, -1) : fs.existsSync(`.data/${what}.jsonl`) ? fs.readFileSync(`.data/${what}.jsonl`, 'utf8').split('\n').filter(Boolean) : [];
const rows = lines.map((l) => {
  const r = JSON.parse(l);
  for (const k of Object.keys(r)) r[k] = typeof r[k] === 'object' && r[k] !== null ? JSON.stringify(r[k]) : decrypt(r[k]);
  return r;
});
const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
const cell = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
console.log(cols.join(','));
for (const r of rows) console.log(cols.map((c) => cell(r[c])).join(','));
console.error(`${rows.length} ${what} exported.`);
