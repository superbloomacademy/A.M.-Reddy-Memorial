import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

/**
 * Submission storage.
 *
 * Development / single-server: appends to `.data/<collection>.jsonl` (outside
 * /public, git-ignored). Sensitive fields are encrypted with AES-256-GCM when
 * DATA_ENCRYPTION_KEY (32-byte hex) is set.
 *
 * Production: replace `save()` with an INSERT into PostgreSQL (see
 * docs/07-technical-architecture.md §5). The function signature stays the same.
 */
const DIR = path.join(process.cwd(), '.data');

function encrypt(text) {
  const keyHex = process.env.DATA_ENCRYPTION_KEY;
  if (!keyHex) return text;
  const key = Buffer.from(keyHex, 'hex');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()]);
  return `enc:${iv.toString('base64')}:${cipher.getAuthTag().toString('base64')}:${enc.toString('base64')}`;
}

export async function save(collection, record, sensitiveFields = []) {
  const row = { ...record };
  for (const f of sensitiveFields) if (row[f] != null) row[f] = encrypt(row[f]);
  await fs.mkdir(DIR, { recursive: true });
  await fs.appendFile(path.join(DIR, `${collection}.jsonl`), JSON.stringify(row) + '\n', { mode: 0o600 });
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
