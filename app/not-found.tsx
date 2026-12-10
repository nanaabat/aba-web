import Link from "next/link";
import { Eyebrow, Plate } from "./motion";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <Plate src="/visuals/aba-part.jpg" tone="#141618" className="plate--hero">
        <div className="not-found__copy">
          <Eyebrow>404</Eyebrow>
          <h1 id="nf-title" className="not-found__title">Nothing has been built here yet.</h1>
          <Link className="btn-go" href="/">Return to Aba</Link>
        </div>
      </Plate>
    </main>
  );
}
