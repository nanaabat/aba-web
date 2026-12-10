"use client";

import { useLayoutEffect } from "react";
import { isLandingFreshLoad, scrollLandingToHero } from "@esi/lib/landing/landing-home-scroll";

/** Backup pin after hydration bootstrap script runs before paint on full loads. */
export function LandingHomeScroll() {
  useLayoutEffect(() => {
    const path = window.location.pathname;
    if (path !== "/" && path !== "" && path !== "/esi") return;

    history.scrollRestoration = "manual";

    if (isLandingFreshLoad() || !window.location.hash) {
      scrollLandingToHero();
    }
  }, []);

  return null;
}
