import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function SignIn() {
  return (
    <main id="main" className="wrap soon">
      <p className="eyebrow">Sign in</p>
      <h1>Coming soon.</h1>
      <p>Accounts open with the waitlist. Questions go to <a href="mailto:hello@abaxvi.com">hello@abaxvi.com</a>.</p>
      <Link className="pill" href="/">Back to Aba</Link>
    </main>
  );
}
