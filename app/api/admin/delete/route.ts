import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/admin-auth";
import { LIST_KEY, listMessages, redis } from "../../../../lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isAdmin())) return new NextResponse("Not found", { status: 404 });
  const id = String((await req.formData()).get("id") || "");
  const hit = (await listMessages(2000)).find((m) => m.msg.id === id);
  if (hit) await redis([["LREM", LIST_KEY, 1, hit.raw]]);
  return NextResponse.redirect(new URL("/admin", req.url), 303);
}
