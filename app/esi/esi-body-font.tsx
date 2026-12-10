"use client";

import { useEffect } from "react";

/** The menu portals to document.body, so the font variable has to live there too. */
export function EsiBodyFont({ className }: { className: string }) {
  useEffect(() => {
    const names = className.split(" ").filter(Boolean);
    document.body.classList.add(...names);
    return () => document.body.classList.remove(...names);
  }, [className]);
  return null;
}
