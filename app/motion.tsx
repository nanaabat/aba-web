"use client";

import { useEffect, useRef, useState } from "react";

function useInView<T extends HTMLElement>(threshold = 0.45) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, on };
}

export function Bullet() {
  return (
    <svg className="t-bullet" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
      <rect width="8" height="8" fill="currentColor" />
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
      <path d="M1 10L10 1M10 1H3.5M10 1V7.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Letter-spaced mono label. Characters fade in when the label scrolls into view. */
export function Eyebrow({ children, as: Tag = "p", id }: { children: string; as?: "p" | "h2"; id?: string }) {
  const { ref, on } = useInView<HTMLElement>(0.5);
  return (
    <Tag ref={ref as never} id={id} className="t-label" data-on={on ? "" : undefined}>
      <Bullet />
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((ch, i) => (
          <span key={i} className="type-ch" style={{ transitionDelay: `${Math.min(i, 28) * 16}ms` }}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Word-by-word rise, the way Terra brings headlines onto the page. */
export function Rise({
  text,
  as: Tag = "p",
  className,
  id,
}: {
  text: string;
  as?: "p" | "h1" | "h2";
  className?: string;
  id?: string;
}) {
  const { ref, on } = useInView<HTMLElement>(0.35);
  const words = text.split(" ");
  return (
    <Tag ref={ref as never} id={id} className={className} data-on={on ? "" : undefined}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="rise" aria-hidden="true">
          <span className="rise__clip"><span style={{ animationDelay: `${Math.min(i, 10) * 22}ms` }}>{word}</span></span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Full-bleed frame: still, a signal scan, and a short name in the lower left. */
export function Plate({
  src,
  tone,
  name,
  priority = false,
  video,
  sources,
  lazy = false,
  children,
  className = "",
}: {
  src: string;
  tone: string;
  name?: string;
  priority?: boolean;
  video?: { webm: string; mp4: string };
  sources?: { avif?: string; webp?: string };
  /** Below-the-fold loops start only once the frame is on screen. */
  lazy?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  const { ref, on } = useInView<HTMLDivElement>(0.28);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOn, setVideoOn] = useState(Boolean(video));
  const playNow = videoOn && (!lazy || on);
  useEffect(() => {
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVideoOn(false);
      return;
    }
    if (!playNow) return;
    const v = videoRef.current;
    if (!v) return;
    let cancel = false;
    const start = () => {
      if (cancel) return;
      v.play().catch(() => setVideoOn(false));
    };
    if (lazy || document.readyState === "complete") {
      const id = window.setTimeout(start, 0);
      return () => { cancel = true; window.clearTimeout(id); };
    }
    window.addEventListener("load", start, { once: true });
    return () => { cancel = true; window.removeEventListener("load", start); };
  }, [video, playNow, lazy]);
  return (
    <div ref={ref} className={`plate ${className}`} data-on={on ? "" : undefined} style={{ background: tone }}>
      <picture className="plate__still">
        {sources?.avif ? <source type="image/avif" srcSet={sources.avif} /> : null}
        {sources?.webp ? <source type="image/webp" srcSet={sources.webp} /> : null}
        <img className="plate__img" src={sources?.webp ?? src} alt="" fetchPriority={priority ? "high" : "low"} decoding={priority ? "sync" : "async"} loading={priority ? "eager" : "lazy"} />
      </picture>
      {video && playNow ? (
        <video
          ref={videoRef}
          className="plate__video"
          muted
          loop
          playsInline
          preload="none"
          poster={sources?.webp ?? src}
          aria-hidden="true"
          onError={() => setVideoOn(false)}
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : null}
      <span className="plate__shade" aria-hidden="true" />
      <span className="plate__scan" aria-hidden="true" />
      {name ? <p className="plate__name" aria-hidden="true">{name}</p> : null}
      {children}
    </div>
  );
}
