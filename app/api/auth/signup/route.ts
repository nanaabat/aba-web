import { NextResponse } from "next/server";
import { accountsEnabled, createAccount, EMAIL_RE, makeSession, normEmail, sameOrigin, SESSION_COOKIE, sessionCookieOptions } from "../../../../lib/accounts";
import { clientIp } from "../../../../lib/admin-auth";
import { rateLimited } from "../../../../lib/ratelimit";

export const dynamic = "force-dynamic";
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").replace(/\u0000/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  const form = await req.formData();
  const name = clean(form.get("name"), 80), email = normEmail(clean(form.get("email"), 200));
  const password = String(form.get("password") ?? "");
  const back = (e: string) => {
    const q = new URLSearchParams({ e }); if (name) q.set("name", name); if (email) q.set("email", email);
    return NextResponse.redirect(new URL(`/signup?${q}`, req.url), 303);
  };
  if (!sameOrigin(req)) return back("origin");
  if (!accountsEnabled()) return back("setup");
  if (clean(form.get("website"), 200)) return NextResponse.redirect(new URL("/signup", req.url), 303); // honeypot
  if (!name) return back("name");
  if (!EMAIL_RE.test(email)) return back("email");
  if (password.length < 8 || password.length > 200) return back("password");
  if (rateLimited(`signup:${clientIp(req.headers)}`, 8, 3600)) return back("wait");
  try {
    const acct = await createAccount(name, email, password);
    if (acct === "exists") return back("exists");
    const s = makeSession(acct);
    const res = NextResponse.redirect(new URL("/dashboard?welcome=1", req.url), 303);
    res.cookies.set(SESSION_COOKIE, s.value, sessionCookieOptions(s.maxAge));
    return res;
  } catch (err) {
    console.error("signup failed", err);
    return back("server");
  }
}
