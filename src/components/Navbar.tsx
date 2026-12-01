"use client";

import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { GitHubBrandIcon } from "./KawaiiCatArt";

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#stack", label: "Stack" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#formacion", label: "Formación" },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 -mx-5 border-b border-[var(--border)] bg-[var(--background)]/88 px-5 backdrop-blur-md sm:-mx-[7.2%] sm:px-[7.2%] xl:-mx-[9%] xl:px-[9%]">
      <div className="flex h-[68px] items-center justify-between gap-4 sm:h-[74px]">
        {/* Brand Monogram */}
        <a
          href="#inicio"
          className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-[var(--plum)]"
        >
          <span className="font-mono-ui grid h-9 w-9 place-items-center rounded-full border border-[#f2c6d7] bg-gradient-to-br from-[#fff5f9] to-[#ffdbe9] text-[12px] font-medium tracking-tight text-[var(--berry-deep)] shadow-xs transition-transform group-hover:scale-105">
            DT
          </span>
          <span className="text-[14px] font-bold tracking-[-0.02em] text-[var(--plum)]">
            Dariangel<span className="text-[var(--berry)]">.</span>
          </span>
        </a>

        {/* Desktop Anchor Links */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold text-[var(--muted-text)] transition-colors hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={CONTACT_INFO.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub de Dariangel (${CONTACT_INFO.githubHandle})`}
            title={`GitHub · ${CONTACT_INFO.githubHandle}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--petal)]/50 hover:text-[var(--berry-deep)]"
          >
            <GitHubBrandIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            aria-haspopup="dialog"
            aria-controls="contact-dialog"
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f1bfd3] bg-[var(--petal)]/50 px-3.5 py-1.5 text-[13.5px] font-bold text-[var(--berry-deep)] transition-all hover:border-[var(--berry)] hover:bg-[var(--petal)] hover:text-[var(--berry-deep)]"
          >
            <span>Hablemos</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
