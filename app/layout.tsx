import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { HeaderControls } from "./header-controls";
import "./globals.css";

const title = "Aba. Creation should enable more creation.";
const description = "Aba is a technology and AI research company. Our mission: to build intelligent systems that expand the possibilities of creation.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Aba" },
  description,
  metadataBase: new URL("https://abaxvi.com"),
  openGraph: { type: "website", siteName: "Aba", title, description: "To build intelligent systems that expand the possibilities of creation.", url: "https://abaxvi.com/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aba. Creation should enable more creation." }] },
  twitter: { card: "summary_large_image", title, description: "To build intelligent systems that expand the possibilities of creation.", images: ["/og.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
export const viewport: Viewport = { themeColor: "#070707", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/rethink-sans.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/ibm-plex-mono-500.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="nav" id="top">
          <div className="nav__inner">
            <span className="ticks" aria-hidden="true"><i /><i /><i /><i /></span>
            <Link href="/" className="brand" aria-label="Aba home">
              <img className="brand__word" src="/brand/wordmark-light.svg" alt="" />
            </Link>
            <span className="nav__rule" aria-hidden="true" />
            <HeaderControls />
          </div>
        </header>
        {children}
        <footer className="foot">
          <div className="foot__cols">
            <div className="foot__col">
              <h3>Sections</h3>
              <ul>
                <li><a href="/#top">Home</a></li>
                <li><a href="/#belief">Belief</a></li>
                <li><a href="/#mission">Mission</a></li>
                <li><a href="/#believe">What we believe</a></li>
                <li><a href="/#principle">Principle</a></li>
                <li><a href="/#contact">Contact</a></li>
              </ul>
            </div>
            <div className="foot__col">
              <h3>Account</h3>
              <ul>
                <li><Link href="/signup">Sign up</Link></li>
                <li><Link href="/signin">Sign in</Link></li>
              </ul>
            </div>
            <div className="foot__col">
              <h3>Contact</h3>
              <ul>
                <li><a href="mailto:hello@abaxvi.com">hello@abaxvi.com</a></li>
              </ul>
            </div>
          </div>
          <img className="foot__mark" src="/brand/wordmark-light.svg" alt="" />
          <div className="foot__bar">
            <span>© 2026 Aba HQ, Inc.</span>
            <span>Creation should enable more creation.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
