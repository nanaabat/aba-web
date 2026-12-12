import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { accountsEnabled, currentAccount } from "../../../lib/accounts";
import { AuthShell, Field, FootLink, Notice } from "../../auth-ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

const errors: Record<string, string> = {
  missing: "Enter your email and password.",
  wrong: "That email and password do not match.",
  wait: "Too many attempts. Try again in a few minutes.",
  origin: "Something went wrong. Please try again.",
  server: "Something went wrong on our side. Please try again.",
  setup: "Accounts are not switched on yet. Please try again soon.",
};

export default async function SignIn({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  if (await currentAccount()) redirect("/dashboard");
  const { e, email = "", out } = await searchParams;
  const off = !accountsEnabled();
  return (
    <AuthShell
      title="Sign in to Aba"
      foot={<>Don&apos;t have an account? <FootLink href="/signup">Sign up</FootLink></>}
    >
      <form className="auth__form" method="post" action="/api/auth/signin">
        <Field id="email" label="Email" type="email" autoComplete="email" inputMode="email" required maxLength={200} defaultValue={email} autoFocus={!email} />
        <Field id="password" label="Password" type="password" autoComplete="current-password" required maxLength={200} autoFocus={Boolean(email)} />
        <Notice text={off ? errors.setup : e ? errors[e] ?? errors.server : undefined} />
        {!e && out ? <Notice tone="info" text="You are signed out." /> : null}
        <button className="auth__btn" type="submit" disabled={off}>Sign in</button>
      </form>
    </AuthShell>
  );
}
