import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { SiteFooter } from "./site-footer";
import "./globals.css";
export const metadata:Metadata={title:{default:"Aba — Make Imagination Physical",template:"%s | Aba"},description:"Physical AI research and products that bring imagination into the physical world.",metadataBase:new URL("https://abaxvi.com")};
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };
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
<SiteFooter />
</body></html>}
