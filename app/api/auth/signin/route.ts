import { NextResponse } from "next/server";
import { accountsEnabled, dummyHash, getAccount, makeSession, normEmail, sameOrigin, SESSION_COOKIE, sessionCookieOptions, verifyPassword } from "../../../../lib/accounts";
import { clientIp } from "../../../../lib/admin-auth";
import { clearLimit, rateLimited } from "../../../../lib/ratelimit";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const form = await req.formData();
  const email = normEmail(String(form.get("email") ?? "").slice(0, 200));
  const password = String(form.get("password") ?? "").slice(0, 200);
  const back = (e: string) => {
    const q = new URLSearchParams({ e }); if (email) q.set("email", email);
    return NextResponse.redirect(new URL(`/signin?${q}`, req.url), 303);
  };
  if (!sameOrigin(req)) return back("origin");
  if (!accountsEnabled()) return back("setup");
  if (!email || !password) return back("missing");
  const ip = clientIp(req.headers);
  if (rateLimited(`signin:ip:${ip}`, 20, 900) || rateLimited(`signin:email:${email}`, 8, 900)) return back("wait");
  try {
    const acct = await getAccount(email);
    const ok = await verifyPassword(password, acct?.hash ?? (await dummyHash()));
    if (!acct || !ok) return back("wrong");
    clearLimit(`signin:email:${email}`);
    const s = makeSession(acct);
    const res = NextResponse.redirect(new URL("/dashboard", req.url), 303);
    res.cookies.set(SESSION_COOKIE, s.value, sessionCookieOptions(s.maxAge));
    return res;
  } catch (err) {
    console.error("signin failed", err);
    return back("server");
  }
}
