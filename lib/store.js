import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { hasRedis, pipeline } from '@/lib/redis';

/**
 * Submission storage (enquiries, grievances, grievance attachments).
 *
 * - Redis (Upstash) when KV_REST_API_URL / KV_REST_API_TOKEN are set. Use this on
 *   Vercel: its file system is read-only, so local files cannot be kept there.
 *   Records go to the list `amrn:<collection>`, attachments to `amrn:upload:<key>`.
 * - Local files in development: `.data/<collection>.jsonl` (git-ignored).
 * - On Vercel with no Redis configured, saving throws, and the form tells the
 *   visitor to call the office. A submission is never silently lost.
 *
 * Sensitive fields are encrypted with AES-256-GCM when DATA_ENCRYPTION_KEY
 * (64 hex characters) is set. Read them back with scripts/export-submissions.mjs.
 */
const DIR = path.join(process.cwd(), '.data');
const ON_VERCEL = Boolean(process.env.VERCEL);

function encrypt(text) {
  const keyHex = process.env.DATA_ENCRYPTION_KEY;
  if (!keyHex) return text;
  const key = Buffer.from(keyHex, 'hex');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()]);
  return `enc:${iv.toString('base64')}:${cipher.getAuthTag().toString('base64')}:${enc.toString('base64')}`;
}

function noStorage() {
  return new Error('No submission storage configured. Connect Upstash Redis to the Vercel project (see README).');
}

export async function save(collection, record, sensitiveFields = []) {
  const row = { ...record };
  for (const f of sensitiveFields) if (row[f] != null) row[f] = encrypt(row[f]);
  const line = JSON.stringify(row);

  if (hasRedis) {
    await pipeline(['RPUSH', `amrn:${collection}`, line]);
    return;
  }
  if (ON_VERCEL) throw noStorage();
  await fs.mkdir(DIR, { recursive: true });
  await fs.appendFile(path.join(DIR, `${collection}.jsonl`), line + '\n', { mode: 0o600 });
}

/** Store an uploaded file privately (never under /public). Returns its key. */
export async function saveUpload(buf, ext) {
  const key = `${crypto.randomUUID()}.${ext}`;
  if (hasRedis) {
    // Encrypted like other personal data when a key is set; base64 either way.
    await pipeline(['SET', `amrn:upload:${key}`, encrypt(buf.toString('base64'))]);
    return key;
  }
  if (ON_VERCEL) throw noStorage();
  const dir = path.join(DIR, 'grievance-uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, key), buf, { mode: 0o600 });
  return key;
}

/** Optional email notification via Resend. Never includes the applicant's personal data. */
export async function notify(subject, text) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.NOTIFY_FROM || 'AMRN Website <no-reply@amreddyengineering.ac.in>', to: [to], subject, text }),
    });
  } catch {
    /* notification failure must not lose the submission (already saved) */
  }
}
