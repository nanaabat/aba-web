import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/admin-auth";
import { deleteMessage } from "../../../../lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isAdmin())) return new NextResponse("Not found", { status: 404 });
  await deleteMessage(String((await req.formData()).get("id") || ""));
  return NextResponse.redirect(new URL("/admin", req.url), 303);
}
