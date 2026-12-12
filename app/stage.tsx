"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "belief", n: "01", corner: "001", label: "Belief" },
  { id: "mission", n: "02", corner: "002", label: "Mission" },
  { id: "believe", n: "03", corner: "003", label: "What we believe" },
  { id: "principle", n: "04", corner: "004", label: "Principle" },
  { id: "contact", n: "05", corner: "005", label: "Contact" },
];

function useCurrentSection() {
  const [current, setCurrent] = useState("belief");
  useEffect(() => {
    const els = SECTIONS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (vis[0]) setCurrent(vis[0].target.id);
    }, { rootMargin: "-30% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return current;
}

function Icon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (name === "belief") return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2.2 13.2 5.2v5.6L8 13.8 2.8 10.8V5.2Z" {...common} /><path d="M8 2.2v11.6M2.8 5.2 8 8.2l5.2-3" {...common} /></svg>;
  if (name === "mission") return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="5.2" {...common} /></svg>;
  if (name === "believe") return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2.4 13.4 8 8 13.6 2.6 8Z" {...common} /></svg>;
  if (name === "principle") return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="3" y="3" width="10" height="10" {...common} /></svg>;
  return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8h10M8 3.2 12.2 8 8 12.8" {...common} /></svg>;
}

export function ToolRail() {
  const current = useCurrentSection();
  return (
    <div className="rail">
      <p className="kicker">Sections</p>
      <div className="forms" aria-label="Sections">
        {SECTIONS.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="form-ico" aria-label={item.label} aria-current={current === item.id ? "location" : undefined}>
            <Icon name={item.id} />
          </a>
        ))}
      </div>
      <p className="kicker">Tools</p>
      <nav className="tools" aria-label="Sections">
        {SECTIONS.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="tool" aria-current={current === item.id ? "location" : undefined}>
            <Icon name={item.id} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

export function IndexBoard() {
  const current = useCurrentSection();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const thumbs = root.querySelectorAll<HTMLElement>("[data-thumb]");
    let raf = 0;
    const apply = (t: number) => {
      const a = reduce.matches ? 0.42 : (t / 36000) % 1;
      thumbs.forEach((el, i) => {
        const pos = (a + i * 0.37) % 1;
        el.style.left = `${8 + pos * 62}%`;
      });
    };
    if (reduce.matches) {
      thumbs.forEach((el, i) => { el.style.left = i === 0 ? "46%" : "12%"; });
      return;
    }
    const loop = (t: number) => { apply(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="board" ref={ref}>
      <p className="kicker">Index</p>
      <div className="tiles">
        {SECTIONS.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="tile" aria-label={`${item.n} ${item.label}`} aria-current={current === item.id ? "location" : undefined}>{item.n}</a>
        ))}
      </div>
      <div className="meters" aria-hidden="true">
        <div className="meter"><i data-thumb="" /></div>
        <div className="meter"><i data-thumb="" /></div>
      </div>
    </div>
  );
}

export function OrbitCube({ frozen = false }: { frozen?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [deg, setDeg] = useState(35);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = (n: number) => el.style.setProperty("--spin", `${n}deg`);
    if (frozen || reduce.matches) { apply(0); setDeg(35); return; }
    let raf = 0;
    let last = performance.now();
    let angle = 0;
    let shown = 35;
    let on = true;
    const loop = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (on) {
        angle = (angle + dt * 0.004) % 360;
        apply(angle);
        const next = Math.round(angle) % 360;
        if (next !== shown) { shown = next; setDeg(next); }
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver((entries) => { on = Boolean(entries[0]?.isIntersecting); }, { threshold: 0.05 });
    io.observe(el);
    const onHide = () => { on = document.visibilityState === "visible" && on; };
    document.addEventListener("visibilitychange", onHide);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener("visibilitychange", onHide); };
  }, [frozen]);

  return (
    <div className="model">
      <div className="model__stage" ref={ref}>
        <div className="cube" aria-hidden="true">
          <div className="cube__spin">
            <span /><span /><span /><span /><span /><span />
          </div>
        </div>
        <svg className="orbit__svg" viewBox="0 0 420 150" aria-hidden="true">
          <ellipse cx="210" cy="78" rx="188" ry="52" fill="none" stroke="#2a2a2a" strokeWidth="1.15" />
          <path d="M158 126 A188 52 0 0 1 262 126" fill="none" stroke="#111" strokeWidth="5" />
        </svg>
        <div className="model__shadow" aria-hidden="true" />
      </div>
      <div className="readout">
        <svg className="axis" viewBox="0 0 36 36" aria-hidden="true">
          <path d="M16 22 V6 M16 22 H32 M16 22 L6 32" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <text x="12" y="6" fontSize="7">Y</text>
          <text x="32" y="20" fontSize="7">X</text>
          <text x="1" y="35" fontSize="7">Z</text>
        </svg>
        <div>
          <p className="readout__kicker">Rotation</p>
          <p className="readout__num" aria-hidden="true">{deg}°</p>
        </div>
      </div>
    </div>
  );
}

export function CornerIndex({ flow = false }: { flow?: boolean }) {
  const current = useCurrentSection();
  const item = SECTIONS.find((s) => s.id === current);
  return <p className={flow ? "corner-index corner-index--flow" : "corner-index"} aria-hidden="true">{item?.corner ?? "001"}</p>;
}
