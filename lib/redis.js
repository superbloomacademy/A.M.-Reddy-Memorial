import 'server-only';

/**
 * Minimal Upstash Redis client over its REST API (plain fetch, no dependency).
 *
 * On Vercel: Storage → Marketplace → Upstash for Redis → connect to this project.
 * That sets KV_REST_API_URL and KV_REST_API_TOKEN automatically. The
 * UPSTASH_REDIS_REST_* names are accepted too (when the database is made on upstash.com).
 */
const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasRedis = Boolean(URL && TOKEN);

/** Run commands in one round trip: pipeline(['INCR', 'k'], ['EXPIRE', 'k', 60]) → [result, result]. */
export async function pipeline(...commands) {
  if (!hasRedis) throw new Error('Redis is not configured (KV_REST_API_URL / KV_REST_API_TOKEN).');
  const res = await fetch(`${URL.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands.map((c) => c.map(String))),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  const out = await res.json();
  const failed = out.find((r) => r.error);
  if (failed) throw new Error(`Redis error: ${failed.error}`);
  return out.map((r) => r.result);
}
