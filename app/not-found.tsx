import Link from "next/link";
import { Crt } from "./instrument";

export default function NotFound() {
  return (
    <main id="main" className="hero hero--404">
      <section className="panel panel--404" aria-labelledby="nf-title">
        <div className="panel__content">
          <Crt mini />
          <div className="panel__copy">
            <p className="eyebrow eyebrow--light">404</p>
            <h1 id="nf-title" className="display">Nothing has grown here yet.</h1>
            <p><Link className="pill pill--light" href="/">Return to Aba</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
