import Link from "next/link";
import { GrowthCanvas } from "./growth-canvas";

export default function NotFound() {
  return (
    <main id="main" className="hero hero--404">
      <section className="panel panel--hero panel--404" aria-labelledby="nf-title">
        <GrowthCanvas name="sprout" stage={2} />
        <div className="panel__content">
          <p className="eyebrow eyebrow--light">404</p>
          <h1 id="nf-title" className="display">Nothing has grown here yet.</h1>
          <p><Link className="pill pill--light" href="/">Return to Aba</Link></p>
        </div>
      </section>
    </main>
  );
}
