// Aba accounts: name, email and password. Each account is one private JSON document in Vercel Blob,
// stored under a hash of the email. Passwords are hashed with scrypt; sessions are signed httpOnly cookies.
import { createHash, createHmac, randomBytes, scrypt as scryptCb, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { cookies } from "next/headers";
import { blobConfigured, Exists, listPaths, readJSON, removeJSON, writeJSON } from "./blob";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number, opts: { N: number; r: number; p: number; maxmem: number }) => Promise<Buffer>;

export const SESSION_COOKIE = "aba_session";
const SESSION_DAYS = 30;

export type Account = { email: string; name: string; hash: string; createdAt: string; sv: number };
export type PublicAccount = Omit<Account, "hash" | "sv">;

export const normEmail = (e: string) => e.trim().toLowerCase();
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const accountPath = (email: string) => `users/${createHash("sha256").update(normEmail(email)).digest("hex")}.json`;

function secret(): string {
  const s = process.env.AUTH_SECRET || "";
  if (s.length >= 32) return s;
  return process.env.NODE_ENV !== "production" ? "aba-local-development-secret-not-for-production" : "";
}
export const accountsEnabled = () => blobConfigured() && secret().length >= 32;

const ADMIN_LIST = (process.env.ADMIN_EMAILS || "turksongroup@gmail.com,turkson.nanabaa@gmail.com")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
export function isAdminEmail(email: string): boolean {
  const e = normEmail(email), domain = e.split("@")[1] || "";
  return ADMIN_LIST.some((a) => (a.startsWith("@") ? domain === a.slice(1) : a === e));
}

// Passwords
const N = 16384, R = 8, P = 1, LEN = 64;
export async function hashPassword(pw: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(pw.normalize("NFKC"), salt, LEN, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64url")}$${key.toString("base64url")}`;
}
export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [alg, n, r, p, salt, key] = stored.split("$");
  if (alg !== "scrypt" || !salt || !key) return false;
  const want = Buffer.from(key, "base64url");
  const got = await scrypt(pw.normalize("NFKC"), Buffer.from(salt, "base64url"), want.length, { N: Number(n), r: Number(r), p: Number(p), maxmem: 64 * 1024 * 1024 });
  return got.length === want.length && timingSafeEqual(got, want);
}
// A fixed hash so sign-in takes the same time whether or not the email has an account.
let dummy: Promise<string> | null = null;
export const dummyHash = () => (dummy ??= hashPassword("aba-dummy-password-for-timing"));

// Accounts
export async function getAccount(email: string): Promise<Account | null> {
  const a = await readJSON<Account>(accountPath(email));
  return a && normEmail(a.email) === normEmail(email) ? a : null;
}
export async function createAccount(name: string, email: string, password: string): Promise<Account | "exists"> {
  const acct: Account = { email: normEmail(email), name, hash: await hashPassword(password), createdAt: new Date().toISOString(), sv: 1 };
  try { await writeJSON(accountPath(email), acct, true); } catch (e) { if (e instanceof Exists) return "exists"; throw e; }
  return acct;
}
export async function deleteAccount(email: string): Promise<void> { await removeJSON(accountPath(email)); }
export async function listAccounts(limit = 1000): Promise<PublicAccount[]> {
  const paths = await listPaths("users/", limit);
  const docs = await Promise.all(paths.map((p) => readJSON<Account>(p)));
  return docs.filter((d): d is Account => Boolean(d))
    .map(({ email, name, createdAt }) => ({ email, name, createdAt }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Sessions: base64url({e, v, x}).hmac
const sign = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");
const eq = (a: string, b: string) => {
  const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
};
export function makeSession(a: Account): { value: string; maxAge: number } {
  const data = Buffer.from(JSON.stringify({ e: a.email, v: a.sv, x: Date.now() + SESSION_DAYS * 864e5 })).toString("base64url");
  return { value: `${data}.${sign(data)}`, maxAge: SESSION_DAYS * 86400 };
}
export const sessionCookieOptions = (maxAge: number) => ({
  httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge,
});
/** The signed-in account, or null. Reads the account so a deleted account is signed out everywhere. */
export async function currentAccount(): Promise<Account | null> {
  if (!accountsEnabled()) return null;
  const v = (await cookies()).get(SESSION_COOKIE)?.value || "";
  const [data, sig] = v.split(".");
  if (!data || !sig || !eq(sig, sign(data))) return null;
  try {
    const { e, v: sv, x } = JSON.parse(Buffer.from(data, "base64url").toString()) as { e: string; v: number; x: number };
    if (typeof e !== "string" || Date.now() > x) return null;
    const a = await getAccount(e);
    return a && a.sv === sv ? a : null;
  } catch { return null; }
}

/** Same-origin check for form posts. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); } catch { return false; }
}
