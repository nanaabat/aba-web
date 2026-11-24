
// Contact submissions are stored in Redis over the Upstash REST API (no SDK needed).
// Works with Vercel's Upstash for Redis integration (KV_REST_API_URL / KV_REST_API_TOKEN)
// or a direct Upstash database (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";

export const LIST_KEY = "aba:contact:messages";
export const storeConfigured = () => Boolean(URL_ && TOKEN);

export async function redis(commands: (string | number)[][]): Promise<unknown[]> {
  if (!storeConfigured()) throw new Error("store_not_configured");
  const res = await fetch(`${URL_.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands.map((c) => c.map(String))),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`store_error_${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  return out.map((r) => { if (r.error) throw new Error(r.error); return r.result; });
}

/** Fixed-window rate limit. Returns true when the caller is over the limit. */
export async function rateLimited(bucket: string, limit: number, windowSec: number): Promise<boolean> {
  const key = `aba:rl:${bucket}`;
  const [count] = await redis([["INCR", key], ["EXPIRE", key, windowSec, "NX"]]);
  return Number(count) > limit;
}

export type ContactMessage = {
  id: string; name: string; email: string; organization: string; message: string; createdAt: string; ua: string;
};

export async function listMessages(limit = 200): Promise<{ raw: string; msg: ContactMessage }[]> {
  const [items] = await redis([["LRANGE", LIST_KEY, 0, limit - 1]]);
  return ((items as string[]) || []).flatMap((raw) => {
    try { return [{ raw, msg: JSON.parse(raw) as ContactMessage }]; } catch { return []; }
  });
}
