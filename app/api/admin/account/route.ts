import { NextResponse } from "next/server";
import { currentAccount, deleteAccount, isAdminEmail, normEmail, sameOrigin } from "../../../../lib/accounts";
import { isAdmin } from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

// Admins (by email, or with the admin password) can remove a waitlist account.
export async function POST(req: Request) {
  const me = await currentAccount();
  const byEmail = Boolean(me && isAdminEmail(me.email));
  if (!sameOrigin(req) || !(byEmail || (await isAdmin()))) return new NextResponse("Not found", { status: 404 });
  const form = await req.formData();
  const email = normEmail(String(form.get("email") ?? ""));
  if (email && email !== me?.email) await deleteAccount(email);
  return NextResponse.redirect(new URL(String(form.get("back") ?? "") === "admin" ? "/admin" : "/dashboard", req.url), 303);
}
