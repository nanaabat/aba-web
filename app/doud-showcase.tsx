"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DOUD_URL as doudUrl } from "./products";

const roles = [
  "engineer",
  "architectural designer",
  "industrial designer",
  "machinist",
  "making buddy",
  "Everything",
  "woodworker",
  "electronics tech",
  "fabricator",
  "prototype shop",
  "making buddy",
  "Everything",
  "product designer",
  "builder",
  "maker",
  "you",
  "making buddy",
  "Everything",
];
const letters = ["d", "o", "u", "d"];
const letterPositions = [70, 350, 630, 910];
const guideRows = [28, 118, 214];
const roleBeatMs = 2400;

export function DoudShowcase() {
  const stage = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const [inView, setInView] = useState(false);
  const [allowsMotion, setAllowsMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const playing = allowsMotion && inView && !paused;
  const role = allowsMotion && entered ? roles[roleIndex] : "making buddy.";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updatePreference = () => setAllowsMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setEntered(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      setInView(visible);
      if (visible) setEntered(true);
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, roleBeatMs);

    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="aba-showcase" aria-labelledby="doud-showcase-heading">
      <div ref={stage} className="doud-stage" data-entered={entered} data-playing={playing}>
        <div className="doud-stage-intro">
          <h2 id="doud-showcase-heading">
            <span className="doud-stage-sr-only">Your making buddy.</span>
            <span className="doud-stage-title" aria-hidden="true">
              Your{" "}
              <span className="doud-stage-roles">
                <span className="doud-stage-role-space">architectural designer</span>
                <span key={role} className="doud-stage-role">{role}</span>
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
          <a className="doud-stage-try" href={doudUrl}>Try Doud</a>
          <button
            type="button"
            className="doud-stage-motion"
            hidden={!allowsMotion}
            aria-label={paused ? "Play role animation" : "Pause role animation"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
