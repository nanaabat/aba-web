import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentAccount, isAdminEmail, listAccounts, type PublicAccount } from "../../../lib/accounts";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Welcome", robots: { index: false, follow: false } };

const day = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/New_York" });
const stamp = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });

export default async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const me = await currentAccount();
  if (!me) redirect("/signin");
  const { welcome, e } = await searchParams;
  const first = me.name.split(/\s+/)[0] || me.name;
  const admin = isAdminEmail(me.email);
  let people: PublicAccount[] = [];
  let problem = "";
  if (admin) { try { people = await listAccounts(); } catch { problem = "Could not load the waitlist. Try again shortly."; } }

  return (
    <main id="main" className="dash">
      <div className="dash__head">
        <div className="dash__intro">
          <p className="eyebrow">{welcome ? "Account created" : "Signed in"}</p>
          <h1 className="dash__title">Welcome to Aba, {first}.</h1>
          <p className="dash__lead">You are on the waitlist. We will write to {me.email} when your access opens.</p>
        </div>
        <form method="post" action="/api/auth/signout"><button className="pill" type="submit">Sign out</button></form>
      </div>

      <section className="dash__card" aria-labelledby="acct">
        <h2 id="acct" className="dash__h2">Your account</h2>
        <dl className="dash__dl">
          <div><dt>Name</dt><dd>{me.name}</dd></div>
          <div><dt>Email</dt><dd>{me.email}</dd></div>
          <div><dt>Joined</dt><dd>{day.format(new Date(me.createdAt))}</dd></div>
          <div><dt>Status</dt><dd>On the waitlist</dd></div>
        </dl>
        <details className="dash__danger" open={e === "confirm"}>
          <summary>Delete account</summary>
          <form method="post" action="/api/auth/delete" className="dash__del">
            <label htmlFor="confirm">Type DELETE to remove your account and leave the waitlist.</label>
            <div className="dash__delrow">
              <input id="confirm" name="confirm" autoComplete="off" required pattern="DELETE" />
              <button className="pill" type="submit">Delete</button>
            </div>
          </form>
        </details>
      </section>

      {admin ? (
        <section className="dash__card" aria-labelledby="wl">
          <h2 id="wl" className="dash__h2">Waitlist <span className="dash__count">{people.length}</span></h2>
          {problem ? <p className="dash__muted">{problem}</p> : null}
          {!problem && people.length === 0 ? <p className="dash__muted">No one has joined yet.</p> : null}
          <ol className="dash__list">
            {people.map((p) => (
              <li key={p.email}>
                <div><strong>{p.name}</strong> <a href={`mailto:${p.email}`}>{p.email}</a></div>
                <div className="dash__row-end">
                  <time dateTime={p.createdAt}>{stamp.format(new Date(p.createdAt))} ET</time>
                  {p.email !== me.email ? (
                    <form method="post" action="/api/admin/account"><input type="hidden" name="email" value={p.email} /><button className="dash__link" type="submit">Remove</button></form>
                  ) : <span className="dash__muted">You</span>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </main>
  );
}
