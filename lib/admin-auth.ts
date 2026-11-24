import { createHmac, createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "aba_admin";
const PASSWORD = process.env.ADMIN_PASSWORD || "";

export const adminConfigured = () => PASSWORD.length >= 10;

// Session token = HMAC of a fixed label with the admin password. Changing ADMIN_PASSWORD signs everyone out.
export const sessionToken = () => createHmac("sha256", PASSWORD).update("aba-admin-session-v1").digest("hex");

const eq = (a: string, b: string) => {
  const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
};

export const passwordMatches = (input: string) => adminConfigured() && eq(input, PASSWORD);

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const c = (await cookies()).get(ADMIN_COOKIE)?.value || "";
  return c.length > 0 && eq(c, sessionToken());
}

export function clientIp(h: Headers): string {
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
}
