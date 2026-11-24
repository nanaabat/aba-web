import Link from "next/link";
import { AbaLogo } from "./logo";
import { DOUD_URL, ESI_URL, OOO_URL } from "./products";

const footerGroups = [
  {
    name: "Research",
    links: [
      { label: "Our research", href: "/research" },
      { label: "Computational memory", href: "/work#ooo" },
    ],
  },
  {
    name: "Policy",
    links: [{ label: "Doud privacy policy", href: "https://wedoudin.com/legal/privacy" }],
  },
  {
    name: "Commitments",
    links: [{ label: "Human-first creation", href: "/about" }],
  },
  {
    name: "Company",
    links: [
      { label: "About Aba", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    name: "Products",
    links: [
      { label: "OOO", href: OOO_URL },
      { label: "Doud", href: DOUD_URL },
      { label: "Esi", href: ESI_URL },
    ],
  },
  {
    name: "Models",
    links: [{ label: "AI research at Aba", href: "/research" }],
  },
  {
    name: "Solutions",
    links: [
      { label: "OOO solutions", href: "https://ooobrain.com/solutions" },
      { label: "Doud demo", href: "https://wedoudin.com/demo" },
    ],
  },
  {
    name: "Help and security",
    links: [
      { label: "OOO documentation", href: "https://ooobrain.com/docs" },
      { label: "Doud privacy policy", href: "https://wedoudin.com/legal/privacy" },
    ],
  },
  {
    name: "Terms and policies",
    links: [
      { label: "Doud terms of service", href: "https://wedoudin.com/legal/terms" },
      { label: "Doud privacy policy", href: "https://wedoudin.com/legal/privacy" },
    ],
  },
];

const socialLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@abaxvi" },
  { label: "X", href: "https://x.com/abaxvi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/18962214/" },
];

export function SiteFooter() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" aria-label="Aba home">
            <AbaLogo className="footer-logo" />
          </Link>
          <p>Make Imagination Physical.</p>
          <p className="footer-belief">A good creation should enable other creations.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {footerGroups.map(({ name, links }) => (
            <details key={name}>
              <summary>{name}</summary>
              {links.map(({ label, href }) => (
                href.startsWith("/")
                  ? <Link key={href} href={href}>{label}</Link>
                  : <a key={href} href={href}>{label}</a>
              ))}
            </details>
          ))}
        </nav>

        <div className="footer-info">
          <div className="footer-mission">
            <h2>Our mission</h2>
            <p>To build intelligent systems that expand the possibilities of creation.</p>
          </div>
          <div className="footer-login">
            <h2>Log in</h2>
            <a href="https://wedoudin.com/login">Doud it</a>
            <a href="https://ooobrain.com/sign-in">Computational memory</a>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© 2026 Aba HQ, Inc.</small>
          <nav aria-label="Social media">
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
