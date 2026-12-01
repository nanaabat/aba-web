// Shared pieces for the sign up and sign in pages, after Grok's sign-in screens: one centered 384px column,
// a 30px heading, small labels, 44px pill inputs, a black 40px pill button and one grey line below.
import Link from "next/link";

export function AuthShell({ title, sub, children, foot }: { title: string; sub?: React.ReactNode; children: React.ReactNode; foot: React.ReactNode }) {
  return (
    <main id="main" className="auth">
      <div className="auth__col">
        <div className="auth__head">
          <h1 className="auth__title">{title}</h1>
          {sub ? <p className="auth__sub">{sub}</p> : null}
        </div>
        {children}
        <p className="auth__foot">{foot}</p>
      </div>
    </main>
  );
}

export function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="auth__field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} {...rest} />
    </div>
  );
}

export function Notice({ text, tone = "error" }: { text?: string; tone?: "error" | "info" }) {
  if (!text) return null;
  return <p className={`auth__notice auth__notice--${tone}`} role={tone === "error" ? "alert" : "status"}>{text}</p>;
}

export const FootLink = ({ href, children }: { href: string; children: React.ReactNode }) => <Link href={href}>{children}</Link>;
