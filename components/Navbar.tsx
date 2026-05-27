"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing & FAQ" },
  { href: "/booking", label: "Book Now" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-sm border-b border-stone-800/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <Link
          href="/"
          className="font-cinzel text-base tracking-[0.2em] text-gold uppercase"
        >
          Tattoos by Patrick
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) =>
            l.href === "/booking" ? (
              <Link
                key={l.href}
                href={l.href}
                className="border border-gold text-gold text-xs tracking-[0.15em] uppercase px-5 py-2 hover:bg-gold hover:text-ink transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className={`text-xs tracking-[0.15em] uppercase transition-colors ${
                  pathname === l.href
                    ? "text-gold"
                    : "text-stone-400 hover:text-stone-100"
                }`}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px bg-stone-300 transition-all duration-200 ${
              open ? "rotate-45 translate-y-[10px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-stone-300 transition-all duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-stone-300 transition-all duration-200 ${
              open ? "-rotate-45 -translate-y-[10px]" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink border-t border-stone-800 px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm tracking-widest uppercase text-stone-300 hover:text-gold transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
