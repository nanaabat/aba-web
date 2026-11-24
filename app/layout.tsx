import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { AbaLogo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SiteFooter } from "./site-footer";
import { DOUD_URL } from "./products";
import "./globals.css";

const title = "Aba — A good creation should enable other creations.";
const description = "Aba is a technology and AI research company. Our mission: to build intelligent systems that expand the possibilities of creation.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Aba" },
  description,
  metadataBase: new URL("https://abaxvi.com"),
  openGraph: { type: "website", siteName: "Aba", title, description: "To build intelligent systems that expand the possibilities of creation.", url: "https://abaxvi.com/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aba. A good creation should enable other creations." }] },
  twitter: { card: "summary_large_image", title, description: "To build intelligent systems that expand the possibilities of creation.", images: ["/og.png"] },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#f4f2ec", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="nav" id="top">
          <div className="nav__inner">
            <Link href="/" className="brand" aria-label="Aba, home"><AbaLogo className="brand__logo" /></Link>
            <nav aria-label="Primary">
              <ul className="nav__links">
                <li><Link href="/research">Research</Link></li>
                <li><Link href="/work">Products</Link></li>
                <li><Link href="/about">Company</Link></li>
                <li><Link href="/careers">Careers</Link></li>
              </ul>
            </nav>
            <div className="nav__actions">
              <Link className="pill nav__contact" href="/#contact">Contact</Link>
              <a className="pill pill--dark" href={DOUD_URL} target="_blank" rel="noopener noreferrer">Try Doud</a>
              <MobileMenu />
            </div>
          </div>
        </header>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
