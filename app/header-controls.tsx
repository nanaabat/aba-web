"use client";
// Header controls after anthropic.com: a "Join us" pill with a small menu, a square search button, and a
// three-line button that opens a full-screen dark menu. Text stays black or white only.
// Overlays render into document.body: the sticky header uses backdrop-filter, which would otherwise trap position:fixed.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AbaLogo } from "./logo";

const NAV = [
  { id: "top", label: "Home", href: "/#top", idx: "00" },
  { id: "belief", label: "Belief", href: "/#belief", idx: "01" },
  { id: "mission", label: "Mission", href: "/#mission", idx: "02" },
  { id: "believe", label: "What we believe", href: "/#believe", idx: "03" },
  { id: "principle", label: "Principle", href: "/#principle", idx: "04" },
  { id: "contact", label: "Contact", href: "/#contact", idx: "05" },
];

function Chevron() {
  return <svg className="hc__chev" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function SearchIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
}
function MenuIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
}
function CloseIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
}

type Hit = { id: string; title: string; text: string };

export function HeaderControls() {
  const [join, setJoin] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<Hit[]>([]);
  const [current, setCurrent] = useState("top");
  const joinRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeAll = useCallback(() => { setJoin(false); setMenu(false); setSearch(false); }, []);

  // Escape closes; outside click closes the Join menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeAll(); if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); } };
    const onDown = (e: MouseEvent) => { if (joinRef.current && !joinRef.current.contains(e.target as Node)) setJoin(false); };
    window.addEventListener("keydown", onKey); document.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [closeAll]);

  // Lock scroll under overlays
  useEffect(() => {
    document.documentElement.style.overflow = menu || search ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu, search]);

  // Which section is on screen (for the bright item in the menu)
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setCurrent(window.scrollY < 80 ? "top" : vis[0].target.id);
    }, { rootMargin: "-30% 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Build the search index from the page's sections when search opens
  useEffect(() => {
    if (!search) return;
    const hits: Hit[] = [];
    document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => {
      const nav = NAV.find((n) => n.id === s.id);
      const h = s.querySelector("h1,h2")?.textContent?.trim() ?? "";
      hits.push({ id: s.id, title: nav?.label ?? h, text: (s.innerText || "").replace(/\s+/g, " ").trim() });
    });
    if (!hits.length) NAV.forEach((n) => hits.push({ id: n.id, title: n.label, text: n.label }));
    setIndex(hits);
    setTimeout(() => inputRef.current?.focus(), 30);
  }, [search]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    const clip = (text: string, start: number) => {
      const raw = text.slice(start, start + 110).trim();
      const cut = raw.length > 96 ? raw.slice(0, raw.lastIndexOf(" ") > 40 ? raw.lastIndexOf(" ") : 96) : raw;
      return (start > 0 ? "…" : "") + cut;
    };
    if (!t) return index.map((h) => ({ ...h, snip: clip(h.text, 0) }));
    // each word matches on a loose stem, so "nature" finds "natural" and "creating" finds "creation"
    const stems = t.split(/\s+/).map((w) => (w.length > 4 ? w.slice(0, Math.max(4, w.length - 2)) : w));
    return index.filter((h) => { const hay = (h.title + " " + h.text).toLowerCase(); return stems.every((w) => hay.includes(w)); }).map((h) => {
      const i = Math.max(0, h.text.toLowerCase().indexOf(stems[0]) - 40);
      return { ...h, snip: clip(h.text, i) };
    });
  }, [q, index]);

  const go = (id: string) => { closeAll(); setQ(""); const el = document.getElementById(id === "top" ? "top" : id); if (el) el.scrollIntoView({ behavior: "smooth" }); else window.location.href = `/#${id}`; };

  return (
    <div className="hc">
      <div className="hc__join" ref={joinRef}>
        <button type="button" className="hc__pill" aria-expanded={join} aria-haspopup="menu" onClick={() => setJoin((v) => !v)}>
          <span>Join us</span><Chevron />
        </button>
        {join && (
          <div className="hc__drop" role="menu">
            <Link role="menuitem" href="/signup" onClick={() => setJoin(false)}>Sign up<small>Join the waitlist</small></Link>
            <Link role="menuitem" href="/signin" onClick={() => setJoin(false)}>Sign in</Link>
          </div>
        )}
      </div>
      <button type="button" className="hc__sq" aria-label="Search" onClick={() => { setJoin(false); setSearch(true); }}><SearchIcon /></button>
      <button type="button" className="hc__sq hc__sq--fill" aria-label="Menu" aria-expanded={menu} onClick={() => { setJoin(false); setMenu(true); }}><MenuIcon /></button>

      {search && createPortal(
        <div className="so" role="dialog" aria-modal="true" aria-label="Search" onMouseDown={(e) => { if (e.target === e.currentTarget) setSearch(false); }}>
          <div className="so__box">
            <div className="so__bar">
              <SearchIcon />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Aba" aria-label="Search Aba"
                onKeyDown={(e) => { if (e.key === "Enter" && results[0]) go(results[0].id); }} />
              <button type="button" className="so__close" aria-label="Close search" onClick={() => setSearch(false)}><CloseIcon /></button>
            </div>
            <ul className="so__list">
              {results.length ? results.map((r) => (
                <li key={r.id}><button type="button" onClick={() => go(r.id)}><strong>{r.title}</strong><span>{r.snip}</span></button></li>
              )) : <li className="so__none">Nothing found.</li>}
            </ul>
          </div>
        </div>, document.body
      )}

      {menu && createPortal(
        <div className="mo" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mo__top">
            <Link href="/" className="mo__brand" aria-label="Aba home" onClick={() => { closeAll(); }}><AbaLogo className="mo__logo" night mark /></Link>
            <button type="button" className="mo__close" aria-label="Close menu" onClick={() => setMenu(false)}><CloseIcon /></button>
          </div>
          <nav className="mo__nav" aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.id} href={n.href} className={n.id === current ? "is-current" : ""} aria-current={n.id === current ? "location" : undefined}
                onClick={(e) => { e.preventDefault(); go(n.id); }}><span className="mo__idx">{n.idx}</span><span>{n.label}</span></a>
            ))}
            <Link href="/signup" className="mo__join" onClick={() => closeAll()}>Join us</Link>
          </nav>
          <div className="mo__foot">
            <a href="mailto:hello@abaxvi.com">hello@abaxvi.com</a>
            <span>Creation should enable more creation.</span>
          </div>
        </div>, document.body
      )}
    </div>
  );
}
