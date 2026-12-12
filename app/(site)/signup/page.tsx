import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { accountsEnabled, currentAccount } from "../../../lib/accounts";
import { AuthShell, Field, FootLink, Notice } from "../../auth-ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign up", robots: { index: false } };

const errors: Record<string, string> = {
  name: "Add your name.",
  email: "Enter a valid email address.",
  password: "Use at least 8 characters for your password.",
  exists: "That email already has an account. Sign in instead.",
  wait: "Too many attempts. Try again in a little while.",
  origin: "Something went wrong. Please try again.",
  server: "Something went wrong on our side. Please try again.",
  setup: "Accounts are not switched on yet. Please try again soon.",
};

export default async function SignUp({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  if (await currentAccount()) redirect("/dashboard");
  const { e, name = "", email = "" } = await searchParams;
  const off = !accountsEnabled();
  return (
    <AuthShell
      title="Create your account"
      sub="Join the Aba waitlist."
      foot={<>Already have an account? <FootLink href="/signin">Sign in</FootLink></>}
    >
      <form className="auth__form" method="post" action="/api/auth/signup">
        <Field id="name" label="Name" type="text" autoComplete="name" required maxLength={80} defaultValue={name} autoFocus={!name} />
        <Field id="email" label="Email" type="email" autoComplete="email" inputMode="email" required maxLength={200} defaultValue={email} />
        <Field id="password" label="Password" type="password" autoComplete="new-password" required minLength={8} maxLength={200} autoFocus={Boolean(name && email)} />
        <div className="field-hp" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <Notice text={off ? errors.setup : e ? errors[e] ?? errors.server : undefined} />
        <button className="auth__btn" type="submit" disabled={off}>Sign up</button>
      </form>
    </AuthShell>
  );
}
