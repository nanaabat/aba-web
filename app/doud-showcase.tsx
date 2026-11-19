"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const doudUrl = "https://wedoudin.com/";
const roles = ["engineer", "designer", "maker"];
const letters = ["d", "o", "u", "d"];
const letterPositions = [70, 350, 630, 910];
const guideRows = [28, 118, 214];
const beatSeconds = 1.05;

export function DoudShowcase() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const element = heading.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="aba-showcase" aria-labelledby="doud-showcase-heading">
      <div className="doud-stage" data-entered={entered}>
        <div className="doud-stage-intro">
          <h2 id="doud-showcase-heading" ref={heading}>
            <span className="doud-stage-sr-only">Your making buddy.</span>
            <span className="doud-stage-title" aria-hidden="true">
              Your{" "}
              <span className="doud-stage-roles">
                {roles.map((role, index) => (
                  <span
                    key={role}
                    className="doud-stage-role"
                    style={{ animationDelay: `${index * beatSeconds}s` }}
                  >
                    {role}
                  </span>
                ))}
                <span
                  className="doud-stage-role-final"
                  style={{ animationDelay: `${roles.length * beatSeconds}s` }}
                >
                  making buddy.
                </span>
              </span>
            </span>
          </h2>
          <p>An agentic computer for making things in the physical world.</p>
        </div>

        <a className="doud-stage-mark" href={doudUrl} aria-label="Open Doud">
          <svg viewBox="0 0 1240 248" aria-hidden="true" focusable="false">
            <g className="doud-stage-guides">
              {guideRows.map((y) => (
                <line key={y} x1="0" x2="1240" y1={y} y2={y} pathLength="1" />
              ))}
              {letterPositions.map((x) => (
                <path key={x} d={`M${x},0v248 M${x + 240},0v248`} />
              ))}
            </g>
            {letters.map((letter, index) => {
              const x = letterPositions[index];
              return (
                <g key={x}>
                  <text
                    className="doud-stage-letter"
                    x={x}
                    y="206"
                    textLength="240"
                    lengthAdjust="spacingAndGlyphs"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    {letter}
                  </text>
                  <path
                    className="doud-stage-nodes"
                    d={`M${x},25h6v6h-6z M${x + 234},25h6v6h-6z M${x},211h6v6h-6z M${x + 234},211h6v6h-6z`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  />
                </g>
              );
            })}
          </svg>
        </a>

        <div className="doud-stage-actions">
          <Link href="/work">Read more</Link>
          <a href={doudUrl}>Try Doud</a>
        </div>
      </div>
    </section>
  );
}
