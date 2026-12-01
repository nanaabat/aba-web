/* Aba generative growth. Each new element grows from an earlier one. Tips that meet
   existing structure join it (interconnection); when growth stalls, new tips regenerate
   from older nodes. Deterministic per seed. */
type Seed = [number, number, number];
type Cfg = {
  theme: "dark" | "light"; seed: number; step: number; density: number; duration: number; branch: number;
  seeds: (W: number, H: number) => Seed[]; mask: (x: number, y: number, W: number, H: number) => number;
};
type Node = { x: number; y: number; p: number; g: number; kids: number };
type Seg = { a: number; b: number; link: number; g: number; l: number; al: number; w: number; k: string };

export type GrowthName = "hero" | "closing" | "line" | "stage" | "sprout";

const CONFIG: Record<GrowthName, Cfg> = {
  hero: {
    theme: "dark", seed: 7, step: 8, density: 1 / 650, duration: 18000, branch: 0.11,
    seeds: (W, H) => [[W * 0.8, H + 4, -1.9], [W + 4, H * 0.3, Math.PI + 0.25]],
    mask: (x, y, W, H) => {
      if (W < 700) { const fy = y / H; return fy < 0.5 ? 1 : Math.max(0.08, 1 - (fy - 0.5) * 3.2); }
      const dx = x / W, dy = 1 - y / H;
      const d = Math.sqrt(Math.pow(dx / 0.56, 2) + Math.pow(dy / 0.78, 2));
      return Math.min(1, Math.max(0.1, (d - 0.72) * 2.2));
    },
  },
  closing: {
    theme: "dark", seed: 23, step: 8, density: 1 / 420, duration: 16000, branch: 0.11,
    seeds: (W, H) => {
      const s: Seed[] = [], n = Math.max(3, Math.round(W / 260));
      for (let i = 0; i < n; i++) s.push([W * (i + 0.5) / n, H + 4, -Math.PI / 2 + (i % 2 ? 0.2 : -0.2)]);
      s.push([W + 4, H * 0.5, Math.PI]);
      return s;
    },
    mask: (x, y, W, H) => {
      const dx = (x / W - 0.3) / 0.55, dy = (y / H - 0.5) / 0.42;
      const d = Math.sqrt(dx * dx + dy * dy);
      return Math.min(1, Math.max(0.05, (d - 0.7) * 1.8));
    },
  },
  line: {
    theme: "light", seed: 41, step: 7, density: 1 / 150, duration: 14000, branch: 0.1,
    seeds: (W, H) => [[-4, H * 0.6, 0.05], [-4, H * 0.35, -0.05]],
    mask: (x, y, W, H) => { const e = Math.min(y, H - y) / (H * 0.3); return Math.min(1, Math.max(0, e)); },
  },
  stage: {
    theme: "light", seed: 5, step: 6, density: 1 / 130, duration: 3200, branch: 0.12,
    seeds: (W, H) => [[W * 0.5, H + 2, -Math.PI / 2]],
    mask: () => 1,
  },
  sprout: {
    theme: "dark", seed: 11, step: 8, density: 1 / 500, duration: 6000, branch: 0.12,
    seeds: (W, H) => [[W * 0.74, H + 2, -Math.PI / 2 - 0.1]],
    mask: () => 1,
  },
};

function rng(seed: number) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function build(cfg: Cfg, W: number, H: number) {
  const R = rng(cfg.seed), step = cfg.step, max = Math.max(60, Math.round(W * H * cfg.density));
  const cell = step * 1.6, cols = Math.ceil(W / cell) + 2, grid: Record<number, number[]> = {};
  const nodes: Node[] = [], segs: Seg[] = [];
  type Tip = { n: number; a: number; pref: number; lvl: number; life: number };
  const tips: Tip[] = [];
  const key = (x: number, y: number) => (Math.floor(x / cell) + 1) + (Math.floor(y / cell) + 1) * cols;
  const addNode = (x: number, y: number, parent: number, gen: number) => {
    nodes.push({ x, y, p: parent, g: gen, kids: 0 });
    const k = key(x, y); (grid[k] || (grid[k] = [])).push(nodes.length - 1);
    return nodes.length - 1;
  };
  const near = (x: number, y: number, self: number) => {
    const cx = Math.floor(x / cell) + 1, cy = Math.floor(y / cell) + 1;
    let best = -1, bd = step * step * 0.75;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const b = grid[(cx + i) + (cy + j) * cols]; if (!b) continue;
      for (const id of b) {
        if (id === self || (nodes[self] && nodes[self].p === id)) continue;
        const n = nodes[id], dx = n.x - x, dy = n.y - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = id; }
      }
    }
    return best;
  };
  cfg.seeds(W, H).forEach((s) => { const id = addNode(s[0], s[1], -1, 0); tips.push({ n: id, a: s[2], pref: s[2], lvl: 0, life: 9999 }); });
  let guard = 0;
  while (nodes.length < max && guard++ < max * 12) {
    if (!tips.length) {
      const src = Math.floor(R() * nodes.length), sn = nodes[src];
      if (sn.kids > 2 || sn.x < 0 || sn.y < 0 || sn.x > W || sn.y > H) continue;
      const par = sn.p >= 0 ? nodes[sn.p] : { x: sn.x, y: sn.y + 1 };
      const pa = Math.atan2(sn.y - par.y, sn.x - par.x);
      const na = pa + (R() < 0.5 ? -1 : 1) * (0.7 + R() * 0.7);
      tips.push({ n: src, a: na, pref: na, lvl: 2, life: 10 + R() * 30 });
      continue;
    }
    const ti = Math.floor(R() * tips.length), t = tips[ti], from = nodes[t.n];
    t.a += (R() - 0.5) * 0.42 + (t.pref - t.a) * 0.06;
    if (--t.life <= 0) { tips.splice(ti, 1); continue; }
    const len = step * (0.75 + R() * 0.5);
    const x = from.x + Math.cos(t.a) * len, y = from.y + Math.sin(t.a) * len;
    if (x < -step * 2 || y < -step * 2 || x > W + step * 2 || y > H + step * 2) { tips.splice(ti, 1); continue; }
    const hit = near(x, y, t.n);
    if (hit >= 0) { segs.push({ a: t.n, b: hit, link: 1, g: from.g + 1, l: t.lvl, al: 0, w: 0, k: "" }); tips.splice(ti, 1); continue; }
    const id2 = addNode(x, y, t.n, from.g + 1); from.kids++;
    segs.push({ a: t.n, b: id2, link: 0, g: from.g + 1, l: t.lvl, al: 0, w: 0, k: "" });
    t.n = id2;
    if (R() < cfg.branch && tips.length < 48) {
      const off = (R() < 0.5 ? -1 : 1) * (0.4 + R() * 0.5);
      tips.push({ n: id2, a: t.a + off, pref: t.a + off * 0.8, lvl: t.lvl + 1, life: (14 + R() * 40) / (1 + t.lvl * 0.15) });
      t.pref -= off * 0.25;
    }
  }
  let gmax = 1; segs.forEach((s) => { if (s.g > gmax) gmax = s.g; });
  segs.forEach((s) => {
    const A = nodes[s.a], B = nodes[s.b];
    const m = cfg.mask((A.x + B.x) / 2, (A.y + B.y) / 2, W, H);
    const depth = 1 - 0.5 * (s.g / gmax);
    s.al = Math.round(m * depth * (s.link ? 0.7 : 1) * 8) / 8;
    s.w = s.link ? 0.6 : Math.max(0.55, 1.9 / (1 + s.l * 0.45));
    s.k = s.al + "|" + (Math.round(s.w * 4) / 4);
  });
  return { nodes, segs };
}

/** Attach a growth drawing to a canvas. Returns a cleanup function. */
export function attachGrowth(canvas: HTMLCanvasElement, name: GrowthName, stage = 0): () => void {
  const cfg = CONFIG[name];
  const ctx = canvas.getContext("2d");
  if (!cfg || !ctx) return () => {};
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const target = stage ? [0, 0.07, 0.32, 1][stage] : 1;
  const dark = cfg.theme === "dark";
  const base = dark ? "239,233,220" : "23,22,20";
  const peak = dark ? 0.5 : 0.55;
  const ember = base; // drawing front in ink, no accent colour
  let data = { nodes: [] as Node[], segs: [] as Seg[] }, W = 1, H = 1;
  let start: number | null = null, raf = 0, visible = false, done = false, startOffset = 0;

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    data = build(cfg, W, H);
  };

  const draw = (p: number) => {
    const { segs, nodes } = data, total = Math.floor(segs.length * target);
    const shown = p * total, whole = Math.floor(shown), frac = shown - whole;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round";
    const buckets: Record<string, Seg[]> = {};
    for (let i = 0; i < Math.min(whole, total); i++) { const s = segs[i]; if (!s.al) continue; (buckets[s.k] || (buckets[s.k] = [])).push(s); }
    Object.keys(buckets).forEach((k) => {
      const [al, w] = k.split("|").map(Number);
      ctx.beginPath();
      buckets[k].forEach((s) => { const A = nodes[s.a], B = nodes[s.b]; ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); });
      ctx.strokeStyle = `rgba(${base},${(al * peak).toFixed(3)})`;
      ctx.lineWidth = w * (dark ? 1 : 0.85);
      ctx.stroke();
    });
    const front = Math.min(whole, total), span = Math.max(12, Math.round(total * 0.025));
    if (p < 1) {
      for (let j = Math.max(0, front - span); j <= front && j < total; j++) {
        const sg = segs[j], A = nodes[sg.a], B = nodes[sg.b], k = 1 - (front - j) / span;
        let bx = B.x, by = B.y;
        if (j === front) { bx = A.x + (B.x - A.x) * frac; by = A.y + (B.y - A.y) * frac; }
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(${ember},${(0.9 * k * Math.max(sg.al, 0.35)).toFixed(3)})`;
        ctx.lineWidth = 1.3; ctx.stroke();
      }
    }
    ctx.fillStyle = `rgba(${base},${(peak * 0.9).toFixed(3)})`;
    for (let q = 0; q < Math.min(whole, total); q++) {
      const s2 = segs[q];
      if (s2.link && s2.al >= 0.5) { const N = nodes[s2.b]; ctx.beginPath(); ctx.arc(N.x, N.y, 1.5, 0, 6.283); ctx.fill(); }
    }
  };

  const frame = (ts: number) => {
    if (start === null) start = ts;
    const p = Math.min(1, (ts - start) / cfg.duration);
    draw(1 - Math.pow(1 - p, 2.2));
    if (p < 1 && visible) raf = requestAnimationFrame(frame);
    else if (p >= 1) { done = true; raf = 0; }
    else { raf = 0; startOffset = ts - start; }
  };
  const play = () => {
    if (done || reduce.matches) { draw(1); done = true; return; }
    if (raf) return;
    raf = requestAnimationFrame((ts) => { start = ts - startOffset; frame(ts); });
  };

  size();
  if (reduce.matches) { draw(1); done = true; } else draw(0);
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) play(); }, { threshold: 0.15 });
  io.observe(canvas);
  let rt: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const r = canvas.getBoundingClientRect();
      if (Math.round(r.width) === W && Math.round(r.height) === H) return;
      size(); draw(done ? 1 : 0);
      if (!done) { startOffset = 0; cancelAnimationFrame(raf); raf = 0; if (visible) play(); }
    }, 150);
  };
  window.addEventListener("resize", onResize);
  return () => { io.disconnect(); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); clearTimeout(rt); };
}
