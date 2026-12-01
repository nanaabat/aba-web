// Private JSON documents in Vercel Blob (store "aba-accounts", connected to the project as BLOB_READ_WRITE_TOKEN).
// In local development without a token, documents live in .data/ on disk so the flows can be tested offline.
import { promises as fs } from "fs";
import path from "path";

const TOKEN = process.env.BLOB_READ_WRITE_TOKEN || "";
const LOCAL = !TOKEN && process.env.NODE_ENV !== "production";
const DIR = path.join(process.cwd(), ".data");

export const blobConfigured = () => Boolean(TOKEN) || LOCAL;
export class Exists extends Error {}

const local = (p: string) => path.join(DIR, p.replace(/[^a-zA-Z0-9/_.-]/g, "_"));
const sdk = () => import("@vercel/blob");

export async function readJSON<T>(p: string): Promise<T | null> {
  if (LOCAL) {
    try { return JSON.parse(await fs.readFile(local(p), "utf8")) as T; } catch { return null; }
  }
  const { get } = await sdk();
  const r = await get(p, { access: "private", useCache: false });
  if (!r || !r.stream) return null;
  try { return (await new Response(r.stream).json()) as T; } catch { return null; }
}

/** Writes a document. With create=true the write fails with Exists if the path is taken. */
export async function writeJSON(p: string, data: unknown, create = false): Promise<void> {
  const body = JSON.stringify(data);
  if (LOCAL) {
    await fs.mkdir(path.dirname(local(p)), { recursive: true });
    try { await fs.writeFile(local(p), body, { flag: create ? "wx" : "w" }); }
    catch (e) { if ((e as NodeJS.ErrnoException).code === "EEXIST") throw new Exists(); throw e; }
    return;
  }
  const { put, BlobError } = await sdk();
  try {
    await put(p, body, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: !create, cacheControlMaxAge: 60 });
  } catch (e) {
    if (create && e instanceof BlobError && /exist/i.test(e.message)) throw new Exists();
    throw e;
  }
}

export async function removeJSON(p: string): Promise<void> {
  if (LOCAL) { await fs.rm(local(p), { force: true }); return; }
  const { del } = await sdk();
  await del(p);
}

/** Paths under a prefix, newest first. */
export async function listPaths(prefix: string, limit = 1000): Promise<string[]> {
  if (LOCAL) {
    try {
      const d = local(prefix.replace(/\/$/, ""));
      const names = await fs.readdir(d);
      const st = await Promise.all(names.map(async (n) => ({ n, t: (await fs.stat(path.join(d, n))).mtimeMs })));
      return st.sort((a, b) => b.t - a.t).slice(0, limit).map((x) => `${prefix.replace(/\/$/, "")}/${x.n}`);
    } catch { return []; }
  }
  const { list } = await sdk();
  const out: { p: string; t: number }[] = [];
  let cursor: string | undefined;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    r.blobs.forEach((b) => out.push({ p: b.pathname, t: new Date(b.uploadedAt).getTime() }));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor && out.length < limit);
  return out.sort((a, b) => b.t - a.t).slice(0, limit).map((x) => x.p);
}
