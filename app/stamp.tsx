"use client";

import { useEffect, useState } from "react";

type Parts = { wd: string; rest: string; year: string; iso: string };

function readStamp(): Parts {
  const now = new Date();
  const iso = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const day = new Intl.DateTimeFormat("en-US", { day: "numeric" }).format(now);
  const month = new Intl.DateTimeFormat("en-US", { month: "long" }).format(now);
  return {
    wd: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(now),
    rest: `${day} ${month}`,
    year: new Intl.DateTimeFormat("en-US", { year: "numeric" }).format(now),
    iso,
  };
}

/** Corner date, set on the client so a static page still shows today. */
export function Stamp({ place = "header" }: { place?: "header" | "hero" }) {
  const [parts, setParts] = useState<Parts | null>(null);
  useEffect(() => { setParts(readStamp()); }, []);
  return (
    <p className={`stamp stamp--${place}`}>
      {parts ? (
        <time dateTime={parts.iso}>
          <span>{parts.wd}</span>
          <span className="stamp__dash" aria-hidden="true">—</span>
          <span>{parts.rest}</span>
          <span className="stamp__year">{parts.year}</span>
        </time>
      ) : <span className="stamp__ghost">—</span>}
    </p>
  );
}
