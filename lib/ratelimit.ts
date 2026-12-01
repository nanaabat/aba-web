// Basic fixed-window rate limiting, kept in memory per server instance. Scrypt hashing adds a cost to every
// password attempt on top of this.
const hits = new Map<string, { n: number; reset: number }>();

/** Counts one hit. Returns true when the caller is over the limit. */
export function rateLimited(bucket: string, limit: number, windowSec: number): boolean {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const cur = hits.get(bucket);
  if (!cur || cur.reset < now) { hits.set(bucket, { n: 1, reset: now + windowSec * 1000 }); return false; }
  cur.n += 1;
  return cur.n > limit;
}
export const clearLimit = (bucket: string) => { hits.delete(bucket); };
