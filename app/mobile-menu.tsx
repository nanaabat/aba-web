"use client";
import { useState } from "react";
import Link from "next/link";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className={open ? "menu-icon open" : "menu-icon"}><i /><i /></span>
      </button>
      {open && (
        <div className="mobile-overlay">
          <nav aria-label="Mobile navigation">
            <Link href="/research" onClick={close}>Research</Link>
            <Link href="/work" onClick={close}>Products</Link>
            <Link href="/about" onClick={close}>Company</Link>
            <Link href="/careers" onClick={close}>Careers</Link>
            <Link href="/#contact" onClick={close}>Contact</Link>
          </nav>
          <p>A good creation should enable other creations.</p>
        </div>
      )}
    </>
  );
}
