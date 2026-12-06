"use client";

import { ArrowUpRight } from "lucide-react";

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
  return (
    <header className="sticky top-0 z-30 -mx-5 border-b border-[var(--border)] bg-[var(--background)]/90 px-5 backdrop-blur-md sm:-mx-[7.2%] sm:px-[7.2%] xl:-mx-[9%] xl:px-[9%]">
      <div className="flex h-[66px] items-center justify-between gap-4 sm:h-[72px]">
        <nav
          className="flex items-center gap-1 overflow-x-auto sm:gap-2"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold text-[var(--muted-text)] transition-colors sm:text-[13.5px] ${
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
          onClick={onOpenContact}
          aria-haspopup="dialog"
          aria-controls="contact-dialog"
          className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--matcha-mid)] bg-[#f2fbf4] px-3.5 py-1.5 text-[13px] font-bold text-[var(--matcha-ink)] transition-all hover:border-[var(--rose-mid)] hover:bg-[#fff3f8] hover:text-[var(--rose-mid)] sm:text-[13.5px]"
        >
          <span>Hablemos</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  );
}
