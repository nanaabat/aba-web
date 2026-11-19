import type { Metadata } from "next";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import "./globals.css";
export const metadata:Metadata={title:{default:"Aba — Make Imagination Physical",template:"%s | Aba"},description:"Physical AI research and products that bring imagination into the physical world.",metadataBase:new URL("https://abaxvi.com")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><header className="site-header">
  <nav className="desktop-nav" aria-label="Research and products">
    <Link href="/research">Research</Link>
    <Link href="/work">Products</Link>
  </nav>
  <Link href="/" className="wordmark" aria-label="Aba home">
    <span className="aba-wordmark" aria-hidden="true" />
  </Link>
  <div className="header-actions">
    <nav className="desktop-nav" aria-label="Company">
      <Link href="/about">Company</Link>
      <Link href="/careers">Careers</Link>
    </nav>
    <a className="try-doud" href="https://wedoudin.com" target="_blank" rel="noopener noreferrer">
      Try Doud
    </a>
    <MobileMenu />
  </div>
</header>
{children}
<footer className="footer" id="site-footer">
  <div className="footer-inner">
    <div className="footer-brand">
      <Link href="/" aria-label="Aba home">
        <span className="aba-wordmark" aria-hidden="true" />
      </Link>
      <p>Make Imagination Physical.</p>
    </div>

    <nav className="footer-links" aria-label="Footer">
      <details>
        <summary>Research</summary>
        <Link href="/research">Our research</Link>
        <Link href="/work#ooo">Computational memory</Link>
      </details>
      <details>
        <summary>Products</summary>
        <a href="https://wedoudin.com">Doud</a>
        <a href="https://ooobrain.com">OOO</a>
        <a href="https://tryesi.com">Esi</a>
      </details>
      <details>
        <summary>Company</summary>
        <Link href="/about">About Aba</Link>
        <Link href="/careers">Careers</Link>
      </details>
      <details>
        <summary>Explore</summary>
        <Link href="/work">Our work</Link>
        <Link href="/research">Research areas</Link>
      </details>
    </nav>

    <div className="footer-mission">
      <h2>Our mission</h2>
      <p>We build intelligent technologies that help people turn imagination into physical reality.</p>
    </div>

    <small className="footer-bottom">© {new Date().getFullYear()} Aba HQ, Inc.</small>
  </div>
</footer>
</body></html>}
