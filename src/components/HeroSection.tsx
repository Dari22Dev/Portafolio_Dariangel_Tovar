"use client";

import { ArrowDown, MessageCircle } from "lucide-react";

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[290px] items-center py-12 sm:min-h-[340px] sm:py-16 lg:min-h-[370px] lg:py-20"
    >
      <div className="max-w-[740px]">
        <h1 className="font-display text-[clamp(40px,6.6vw,76px)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--plum)]">
          Dariangel Tovar
          <br />
          <span className="text-[var(--berry-deep)]">
            Desarrolladora Full Stack
          </span>
        </h1>

        <p className="mt-5 max-w-[540px] text-[16px] leading-[1.75] text-[var(--muted-text)] sm:mt-6 sm:text-[17px]">
          Me gusta transformar ideas en soluciones digitales ordenadas,
          confiables y fáciles de usar, cuidando tanto la arquitectura como el
          detalle visual.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-[12px] bg-[var(--berry-deep)] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(168,28,86,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[var(--berry)]"
          >
            <span>Explorar proyectos</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-[13.5px] font-bold text-[var(--plum)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--blush)] hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Hablemos</span>
          </button>
        </div>
      </div>
    </section>
  );
}
