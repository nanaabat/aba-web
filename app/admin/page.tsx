import type { Metadata } from "next";
import { adminConfigured, isAdmin } from "../../lib/admin-auth";
import { listMessages, storeConfigured, type ContactMessage } from "../../lib/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const errors: Record<string, string> = {
  "1": "That password is not right.",
  wait: "Too many attempts. Try again in a few minutes.",
  setup: "The admin password has not been set up yet.",
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  if (!(await isAdmin())) {
    return (
      <main className="admin">
        <section className="admin-card">
          <p className="eyebrow">Aba / Admin</p>
          <h1 className="admin-title">Sign in</h1>
          {!adminConfigured() ? (
            <p className="admin-note">Admin access is not switched on. Set the <code>ADMIN_PASSWORD</code> environment variable (10+ characters) in Vercel and redeploy.</p>
          ) : (
            <form className="admin-login" method="post" action="/api/admin/login">
              <label htmlFor="admin-password">Password</label>
              <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
              {e && errors[e] ? <p className="form-error" role="alert">{errors[e]}</p> : null}
              <button className="pill pill--dark" type="submit">Sign in</button>
            </form>
          )}
        </section>
      </main>
    );
  }

  let messages: { msg: ContactMessage }[] = [];
  let problem = "";
  if (!storeConfigured()) problem = "Message storage is not connected. Add Upstash for Redis to the Vercel project (it sets KV_REST_API_URL and KV_REST_API_TOKEN) and redeploy.";
  else {
    try { messages = await listMessages(200); } catch { problem = "Could not reach message storage. Try again shortly."; }
  }
  const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });

  return (
    <main className="admin">
      <div className="admin-head">
        <div>
          <p className="eyebrow">Aba / Admin</p>
          <h1 className="admin-title">Messages <span>{messages.length}</span></h1>
        </div>
        <form method="post" action="/api/admin/logout"><button className="pill" type="submit">Sign out</button></form>
      </div>
      {problem ? <p className="admin-note">{problem}</p> : null}
      {!problem && messages.length === 0 ? <p className="admin-note">No messages yet.</p> : null}
      <ol className="admin-list">
        {messages.map(({ msg }) => (
          <li key={msg.id} className="admin-item">
            <div className="admin-meta">
              <strong>{msg.name}</strong>
              <a href={`mailto:${msg.email}`}>{msg.email}</a>
              {msg.organization ? <span>{msg.organization}</span> : null}
              <time dateTime={msg.createdAt}>{fmt.format(new Date(msg.createdAt))} ET</time>
            </div>
            <p className="admin-message">{msg.message}</p>
            <form method="post" action="/api/admin/delete">
              <input type="hidden" name="id" value={msg.id} />
              <button className="admin-delete" type="submit">Delete</button>
            </form>
          </li>
        ))}
      </ol>
    </main>
  );
}
