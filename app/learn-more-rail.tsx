"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function LearnMoreRail({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const list = rail.current;
    if (!list) return;

    const updateControls = () => {
      setCanGoBack(list.scrollLeft > 1);
      setCanGoForward(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
    };

    const resize = new ResizeObserver(updateControls);
    resize.observe(list);
    list.addEventListener("scroll", updateControls, { passive: true });
    updateControls();
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", updateControls);
    };
  }, []);

  function browse(direction: -1 | 1) {
    const list = rail.current;
    const first = list?.children[0];
    const second = list?.children[1];
    if (!list || !first || !second) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: step * direction });
  }

  return (
    <section className="home-learn" aria-labelledby="learn-more-heading">
      <div className="home-learn-heading">
        <div>
          <h2 className="home-section-heading" id="learn-more-heading">Learn more</h2>
          <p className="home-learn-swipe">Swipe to explore</p>
        </div>
        <div className="home-learn-controls">
          <button type="button" aria-controls="home-learn-cards" disabled={!canGoBack} onClick={() => browse(-1)}>
            Previous
          </button>
          <button type="button" aria-controls="home-learn-cards" disabled={!canGoForward} onClick={() => browse(1)}>
            Next
          </button>
        </div>
      </div>
      <ul className="home-learn-grid" id="home-learn-cards" ref={rail} tabIndex={0} aria-labelledby="learn-more-heading">
        {children}
      </ul>
    </section>
  );
}
