"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#stack", label: "Stack" },
  { href: "#formacion", label: "Formación" },
  { href: "#proyectos", label: "Proyectos" },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 -mx-5 border-b border-[var(--border)] bg-[var(--background)]/95 px-4 backdrop-blur-md sm:-mx-[7.2%] sm:px-[7.2%] xl:-mx-[9%] xl:px-[9%]">
      <div className="flex h-[62px] items-center justify-between gap-2 md:h-[72px] md:gap-4">
        {/* Mobile-only Hamburger Button (top-left) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum)] transition-colors hover:border-[var(--rose-mid)] hover:text-[var(--rose-mid)] md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {/* Desktop Navigation (unchanged on >= 768px / PC) */}
        <nav
          className="hidden items-center gap-2 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-semibold text-[var(--muted-text)] transition-colors ${
                idx % 2 === 0
                  ? "hover:bg-[#fff2f7] hover:text-[var(--rose-mid)]"
                  : "hover:bg-[#eef9f0] hover:text-[var(--matcha-ink)]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onOpenContact();
          }}
          aria-haspopup="dialog"
          aria-controls="contact-dialog"
          className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--matcha-mid)] bg-[#f2fbf4] px-3.5 text-[13px] font-bold text-[var(--matcha-ink)] transition-all hover:border-[var(--rose-mid)] hover:bg-[#fff3f8] hover:text-[var(--rose-mid)] md:min-h-0 md:py-1.5 md:text-[13.5px]"
        >
          <span>Hablemos</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Mobile-only Dropdown Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Menú móvil"
          className="border-t border-[var(--border)] py-2.5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-[12px] px-3 text-[14.5px] font-semibold text-[var(--plum)] transition-colors ${
                    idx % 2 === 0
                      ? "hover:bg-[#fff2f7] hover:text-[var(--rose-mid)]"
                      : "hover:bg-[#eef9f0] hover:text-[var(--matcha-ink)]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
