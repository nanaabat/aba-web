import { NextResponse } from "next/server";
import { SESSION_COOKIE, sessionCookieOptions } from "../../../../lib/accounts";

export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL("/signin?out=1", req.url), 303);
  res.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return res;
}
