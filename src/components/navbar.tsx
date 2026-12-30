"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const links = [
    ["Work", "/#projects"],
    ["Experience", "/#experience"],
    ["About", "/#about"],
    ["Systems", "/#systems"],
    ["Contact", "/#contact"],
  ];

  return (
    <header className="nav-wrap">
      <nav className="floating-nav" aria-label="Primary navigation">
        <Link className="nav-brand" href="/" onClick={() => setOpen(false)}><span className="brand-dot" />Himesh Raj</Link>
        <button ref={menuButtonRef} className="nav-menu-button" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
          <span className="nav-menu-label">Menu</span>
          <span className="menu-icon" aria-hidden="true"><i /><i /></span>
        </button>
        <div id="site-menu" className={`nav-links${open ? " is-open" : ""}`}>
          {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="nav-talk" href="/#contact" onClick={() => setOpen(false)}>Let’s talk <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>
    </header>
  );
}
