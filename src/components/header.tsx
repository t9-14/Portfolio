"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import Wordmark from "./wordmark";

const links = [
  { label: "home", href: "#top" },
  { label: "about", href: "#about" },
  { label: "expertise", href: "#expertise" },
  { label: "work", href: "#work" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell header-inner">
        <Wordmark />
        <button
          className="nav-toggle"
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-navigation" className="site-nav" aria-label="Main navigation" data-open={open}>
          {links.map(({ label, href }, index) => (
            <a key={href} href={href} onClick={() => {
              setOpen(false);
              if (open) document.getElementById(href.slice(1))?.focus({ preventScroll: true });
            }}>
              <span className="nav-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="nav-slashes" aria-hidden="true">//</span>{label}
            </a>
          ))}
        </nav>
        <a className="header-social" href="https://github.com/t9-14">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  );
}
