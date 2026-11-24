import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, clientIp, passwordMatches, sessionToken } from "../../../../lib/admin-auth";
import { rateLimited, storeConfigured } from "../../../../lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const back = (q: string) => NextResponse.redirect(new URL(`/admin${q}`, req.url), 303);
  if (!adminConfigured()) return back("?e=setup");
  if (storeConfigured()) {
    try { if (await rateLimited(`login:${clientIp(req.headers)}`, 10, 900)) return back("?e=wait"); } catch { /* fall through */ }
  }
  const form = await req.formData();
  const password = String(form.get("password") || "");
  if (!passwordMatches(password)) return back("?e=1");
  const res = back("");
  res.cookies.set(ADMIN_COOKIE, sessionToken(), { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
