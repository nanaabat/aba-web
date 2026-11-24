"use client";

import { useEffect, useRef } from "react";
import { attachGrowth, type GrowthName } from "./growth";

export function GrowthCanvas({ name, stage = 0, className = "growth" }: { name: GrowthName; stage?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? attachGrowth(ref.current, name, stage) : undefined), [name, stage]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
