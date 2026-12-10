import { HeaderControls } from "./header-controls";
import { CornerIndex } from "./stage";
import { Stamp, YearMark } from "./stamp";
import { Wordmark } from "./wordmark";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="floor" aria-hidden="true"><div className="floor__plane" /></div>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav" id="top">
        <div className="nav__inner">
          <Stamp />
          <div className="nav__cluster">
            <YearMark />
            <HeaderControls />
          </div>
        </div>
      </header>
      <Wordmark className="markbox" />
      <CornerIndex />
      {children}
      <footer className="foot">
        <div className="foot__inner">
          <p className="foot__line">Creation should enable more creation.</p>
          <p className="foot__legal">© 2026 Aba HQ, Inc.</p>
        </div>
      </footer>
    </>
  );
}
