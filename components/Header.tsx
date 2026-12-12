"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/aktualno", label: "Aktualno" },
  { href: "/rally", label: "Rally" },
  { href: "/eco", label: "Eco rally" },
  { href: "/run", label: "Tek" },
  { href: "/galerija", label: "Galerija" },
  { href: "/#kontakt", label: "Kontakt" },
];

const heroPages = new Set(["/", "/rally", "/eco", "/run"]);

export function Wordmark() {
  return (
    <span className="wordmark">
      <span>Lupi</span>
      <span>Racing</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open || !heroPages.has(pathname);

  return (
    <header className={solid ? "site-header is-solid" : "site-header"}>
      <div className="header-bar">
        <Link href="/" className="brand" aria-label="Lupi Racing, domov">
          <Wordmark />
        </Link>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Glavna navigacija">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              style={{ "--i": index } as React.CSSProperties}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          className={open ? "menu-button is-open" : "menu-button"}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Zapri meni" : "Odpri meni"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
