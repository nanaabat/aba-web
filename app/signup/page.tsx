import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sign up", robots: { index: false } };

export default function SignUp() {
  return (
    <main id="main" className="wrap soon">
      <p className="eyebrow">Join us</p>
      <h1>Coming soon.</h1>
      <p>The Aba waitlist opens shortly. Until then, write to us at <a href="mailto:hello@abaxvi.com">hello@abaxvi.com</a>.</p>
      <Link className="pill" href="/">Back to Aba</Link>
    </main>
  );
}
