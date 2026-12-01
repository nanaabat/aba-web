// Contact messages: one private JSON document per message in Vercel Blob (see lib/blob.ts).
import { blobConfigured, listPaths, readJSON, removeJSON, writeJSON } from "./blob";
export { rateLimited } from "./ratelimit";

export const storeConfigured = blobConfigured;

export type ContactMessage = {
  id: string; name: string; email: string; organization: string; message: string; createdAt: string; ua: string;
};
const msgPath = (id: string) => `contact/${id}.json`;

export async function saveMessage(m: ContactMessage): Promise<void> { await writeJSON(msgPath(m.id), m, true); }

export async function listMessages(limit = 200): Promise<{ msg: ContactMessage }[]> {
  const paths = await listPaths("contact/", limit);
  const docs = await Promise.all(paths.map((p) => readJSON<ContactMessage>(p)));
  return docs.filter((d): d is ContactMessage => Boolean(d)).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((msg) => ({ msg }));
}

export async function deleteMessage(id: string): Promise<void> {
  if (/^[a-f0-9-]{36}$/.test(id)) await removeJSON(msgPath(id));
}
