"use client";

import { useEffect, useRef, useState } from "react";

const INDEX = [
  { id: "belief", n: "01", label: "Founding belief" },
  { id: "mission", n: "02", label: "Our mission" },
  { id: "believe", n: "03", label: "What we believe" },
  { id: "principle", n: "04", label: "Our principle" },
  { id: "contact", n: "05", label: "Contact" },
];

function useCurrentSection() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const els = INDEX.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (vis[0]) setCurrent(vis[0].target.id);
    }, { rootMargin: "-28% 0px -48% 0px", threshold: [0.15, 0.4, 0.7] });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return current;
}

export function Scope({ tone = "crt" }: { tone?: "crt" | "plot" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let loopOn = false;
    let onScreen = false;
    let phase = 1.15;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.max(1, Math.round(rect.width));
      const nh = Math.max(1, Math.round(rect.height));
      const bw = Math.round(nw * dpr);
      const bh = Math.round(nh * dpr);
      if (nw === w && nh === h && canvas.width === bw && canvas.height === bh) return;
      w = nw;
      h = nh;
      canvas.width = bw;
      canvas.height = bh;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const wave = (x: number) => {
      const a = (x / Math.max(w, 1)) * Math.PI * 2;
      const amp = h * (tone === "plot" ? 0.28 : 0.26);
      const mid = h * 0.52;
      const pace = tone === "plot" ? 3.4 : 2.4;
      return mid
        + Math.sin(a * pace + phase) * amp * 0.58
        + Math.sin(a * pace * 2.15 + phase * 1.35) * amp * 0.22
        + Math.sin(a * (pace * 0.45) + phase * 0.4) * amp * 0.2;
    };

    const draw = () => {
      if (w < 2 || h < 2) return;
      ctx.clearRect(0, 0, w, h);
      const grid = tone === "crt" ? "rgba(255,255,255,0.075)" : "rgba(27,26,23,0.07)";
      const axis = tone === "crt" ? "rgba(255,255,255,0.18)" : "rgba(27,26,23,0.18)";
      const step = tone === "plot" ? 24 : 22;
      ctx.lineWidth = 1;
      ctx.strokeStyle = grid;
      ctx.beginPath();
      for (let x = 0.5; x <= w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0.5; y <= h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();
      ctx.strokeStyle = axis;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.52);
      ctx.lineTo(w, h * 0.52);
      ctx.stroke();

      const trace = () => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const y = wave(x);
          if (x === 0) ctx.moveTo(0, y);
          else ctx.lineTo(x, y);
        }
      };
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      trace();
      ctx.strokeStyle = tone === "crt" ? "rgba(255,122,48,0.45)" : "rgba(27,26,23,0.16)";
      ctx.lineWidth = tone === "crt" ? 7 : 4;
      ctx.stroke();
      trace();
      ctx.strokeStyle = tone === "crt" ? "#ff6a1f" : "#1b1a17";
      ctx.lineWidth = 1.75;
      ctx.stroke();
    };

    const frame = () => {
      phase += 0.012;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (loopOn) return;
      loopOn = true;
      resize();
      if (reduce.matches) { draw(); return; }
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      loopOn = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = Boolean(entries[0]?.isIntersecting);
      if (onScreen && !document.hidden) start();
      else stop();
    }, { threshold: 0.02 });
    io.observe(canvas);

    const ro = new ResizeObserver(() => { resize(); if (loopOn || reduce.matches) draw(); });
    ro.observe(canvas);

    const onVis = () => { if (document.hidden) stop(); else if (onScreen) start(); };
    const onReduce = () => { stop(); if (onScreen) start(); };
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener("change", onReduce);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener("change", onReduce);
    };
  }, [tone]);

  return <canvas ref={ref} className={`scope scope--${tone}`} aria-hidden="true" />;
}

export function Crt({ mini = false }: { mini?: boolean }) {
  return (
    <div className={mini ? "crt crt--mini" : "crt"} aria-hidden="true">
      <div className="crt__ring">
        <div className="crt__glass">
          <Scope tone="crt" />
        </div>
      </div>
    </div>
  );
}

function Knob() {
  const ticks = [];
  for (let i = 0; i <= 24; i++) {
    const ang = ((-210 + (i / 24) * 240) * Math.PI) / 180;
    const r1 = i % 6 === 0 ? 25 : 28.5;
    const x1 = 40 + Math.cos(ang) * r1;
    const y1 = 42 + Math.sin(ang) * r1;
    const x2 = 40 + Math.cos(ang) * 33;
    const y2 = 42 + Math.sin(ang) * 33;
    ticks.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 6 === 0 ? 1.5 : 0.8} />);
  }
  return (
    <div className="knob">
      <svg viewBox="0 0 80 80" width="84" height="84">
        <g fill="none" stroke="currentColor" strokeLinecap="round">{ticks}</g>
        <g className="knob__rotor">
          <circle cx="40" cy="42" r="14" fill="#1c1c1b" />
          <circle cx="40" cy="42" r="5" fill="#ff6a1f" />
          <line x1="40" y1="42" x2="40" y2="30" stroke="#f4f1ea" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
      <span>Trace</span>
    </div>
  );
}

function Fader() {
  return (
    <div className="fader">
      <div className="fader__ticks">
        {Array.from({ length: 9 }, (_, i) => <span key={i} />)}
      </div>
      <div className="fader__track"><div className="fader__thumb" /></div>
      <span className="fader__label">Level</span>
    </div>
  );
}

export function Instrument() {
  const current = useCurrentSection();
  return (
    <div className="inst">
      <div className="inst__scope">
        <Crt />
        <p className="crt__tag" aria-hidden="true"><span>Scope</span><span className="live">Live</span></p>
      </div>
      <div className="inst__side">
        <nav className="inst__index" aria-label="Sections">
          <span className="inst__kicker" aria-hidden="true" />
          {INDEX.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-label={`${item.n} ${item.label}`} aria-current={current === item.id ? "location" : undefined}>
              <span>{item.n}</span>
              <i />
            </a>
          ))}
        </nav>
        <div className="inst__meters" aria-hidden="true">
          <Knob />
          <Fader />
        </div>
      </div>
    </div>
  );
}

export function WireCube() {
  return (
    <div className="cube" aria-hidden="true">
      <div className="cube__spin">
        <span /><span /><span /><span /><span /><span />
      </div>
    </div>
  );
}
