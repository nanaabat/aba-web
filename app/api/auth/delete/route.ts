import { NextResponse } from "next/server";
import { currentAccount, deleteAccount, sameOrigin, SESSION_COOKIE, sessionCookieOptions } from "../../../../lib/accounts";

export const dynamic = "force-dynamic";

// Deletes the signed-in account. The form asks the person to type DELETE first.
export async function POST(req: Request) {
  const acct = await currentAccount();
  if (!acct || !sameOrigin(req)) return NextResponse.redirect(new URL("/signin", req.url), 303);
  if (String((await req.formData()).get("confirm") ?? "").trim() !== "DELETE") return NextResponse.redirect(new URL("/dashboard?e=confirm", req.url), 303);
  await deleteAccount(acct.email);
  const res = NextResponse.redirect(new URL("/?deleted=1", req.url), 303);
  res.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return res;
}
