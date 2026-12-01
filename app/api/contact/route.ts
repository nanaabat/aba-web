import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { rateLimited, saveMessage, storeConfigured } from "../../../lib/store";
import { clientIp } from "../../../lib/admin-auth";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 }); }

  // Spam protection: honeypot field must stay empty, and the form must have been open for a few seconds.
  const startedAt = Number(body.t || 0);
  if (clean(body.website, 200) || !startedAt || Date.now() - startedAt < 3000) {
    return NextResponse.json({ ok: true }); // pretend success to bots
  }

  const name = clean(body.name, 120), email = clean(body.email, 200), organization = clean(body.organization, 160), message = clean(body.message, 5000);
  if (!name || !EMAIL.test(email) || message.length < 2) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  if (!storeConfigured()) {
    console.error("Contact form: storage is not configured (connect a Vercel Blob store: BLOB_READ_WRITE_TOKEN).");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
  try {
    if (rateLimited(`contact:${clientIp(req.headers)}`, 5, 3600)) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }
    const record = { id: randomUUID(), name, email, organization, message, createdAt: new Date().toISOString(), ua: clean(req.headers.get("user-agent"), 200) };
    await saveMessage(record);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact form store error", e);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
}
