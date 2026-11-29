import 'server-only';
import crypto from 'node:crypto';
import { headers } from 'next/headers';
import { hasRedis, pipeline } from '@/lib/redis';

/**
 * Form-protection helpers (docs/08-security-plan.md §3).
 * - In-memory sliding-window rate limiter (swap for Upstash Redis in production:
 *   in-memory limits are per server instance).
 * - Cloudflare Turnstile verification (enabled when TURNSTILE_SECRET_KEY is set).
 * - Signed form-render timestamps to reject bots that submit instantly.
 */

const buckets = new Map();

export async function clientIp() {
  const h = await headers();
  return (h.get('cf-connecting-ip') || h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0] || '0.0.0.0').trim();
}

export function hashIp(ip) {
  const salt = process.env.IP_HASH_SALT || 'amrn-dev-salt';
  return crypto.createHash('sha256').update(salt + ip).digest('hex').slice(0, 24);
}

/**
 * Returns true if allowed. Uses Redis when configured (shared by every Vercel
 * instance: fixed window, INCR + PEXPIRE NX), else memory (one server only).
 * If Redis is down, fall back to memory rather than block real visitors.
 */
export async function rateLimit(key, limit, windowMs) {
  if (hasRedis) {
    try {
      const k = `amrn:rl:${crypto.createHash('sha256').update(key).digest('hex').slice(0, 32)}`;
      const [count] = await pipeline(['INCR', k], ['PEXPIRE', k, windowMs, 'NX']);
      return count <= limit;
    } catch (err) {
      console.error('rate limit (redis) failed, using memory', err);
    }
  }
  return memoryRateLimit(key, limit, windowMs);
}

function memoryRateLimit(key, limit, windowMs) {
  const now = Date.now();
  const arr = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= limit) {
    buckets.set(key, arr);
    return false;
  }
  arr.push(now);
  buckets.set(key, arr);
  if (buckets.size > 10000) buckets.clear(); // bound memory
  return true;
}

const SECRET = () => process.env.FORM_SIGNING_SECRET || 'dev-only-change-me';

/** Token embedded in the form when rendered: "<timestamp>.<hmac>" */
export function formToken() {
  const ts = Date.now().toString();
  const sig = crypto.createHmac('sha256', SECRET()).update(ts).digest('hex').slice(0, 32);
  return `${ts}.${sig}`;
}

/** Valid if signed by us, at least `minMs` old, and not older than 2 hours. */
export function checkFormToken(token, minMs = 3000) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const [ts, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SECRET()).update(ts).digest('hex').slice(0, 32);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const age = Date.now() - Number(ts);
  return age >= minMs && age < 2 * 60 * 60 * 1000;
}

export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured (development)
  if (!token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: String(token), remoteip: ip }),
      cache: 'no-store',
    });
    const data = await res.json();
    return data.success === true;
  } catch {
    return false;
  }
}

export function referenceNumber(prefix) {
  const y = new Date().getFullYear();
  const rand = crypto.randomInt(0, 36 ** 6).toString(36).toUpperCase().padStart(6, '0');
  return `AMRN-${prefix}-${y}-${rand}`;
}
