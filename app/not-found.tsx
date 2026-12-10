import Link from "next/link";
import { OrbitCube } from "./stage";
import { SiteChrome } from "./site-chrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <main id="main" className="hero hero--404">
      <OrbitCube frozen />
      <p className="eyebrow">404</p>
      <h1 id="nf-title" className="hero__title">Nothing has grown here yet.</h1>
      <p><Link className="pill pill--dark" href="/">Return to Aba</Link></p>
    </main>
    </SiteChrome>
  );
}
