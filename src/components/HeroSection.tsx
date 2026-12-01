"use client";

import { ArrowDown, ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { CONTACT_INFO, PROJECTS } from "@/data/portfolio";
import { GitHubBrandIcon } from "./KawaiiCatArt";

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const completedCount = PROJECTS.filter((p) => p.status === "completed").length;
  const inProgressCount = PROJECTS.filter((p) => p.status === "in-progress").length;

  return (
    <section
      id="inicio"
      className="relative py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        {/* Left: Editorial Intro + Primary Actions */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--matcha)] bg-[#ecffef] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--forest)] shadow-xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--mint-vivid)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#24b54a]" />
            </span>
            <span>{CONTACT_INFO.availability}</span>
          </div>

          <h1 className="font-display text-[clamp(40px,6.4vw,74px)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--plum)]">
            Dariangel Tovar
            <br />
            <span className="text-[var(--berry-deep)]">
              Desarrolladora Full Stack
            </span>
          </h1>

          <p className="mt-5 max-w-[530px] text-[16px] leading-[1.75] text-[var(--muted-text)] sm:mt-6 sm:text-[17px]">
            Me gusta transformar ideas en soluciones digitales ordenadas,
            confiables y fáciles de usar, cuidando tanto la arquitectura como el
            detalle visual.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[12px] bg-[var(--berry-deep)] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(168,28,86,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[var(--berry)]"
            >
              <span>Explorar proyectos</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-[13.5px] font-bold text-[var(--plum)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Hablemos</span>
            </button>

            <a
              href={CONTACT_INFO.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[12px] px-3.5 py-2 text-[13px] font-semibold text-[var(--muted-text)] transition-colors hover:text-[var(--berry-deep)]"
            >
              <GitHubBrandIcon className="h-4 w-4" />
              <span>GitHub {CONTACT_INFO.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Editorial Quick Spec Card */}
        <aside
          aria-label="Resumen de perfil"
          className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] via-[#fff9fb] to-[#fff2f7] p-6 shadow-[0_16px_38px_rgba(45,27,34,0.06)]"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3.5">
            <span className="font-mono-ui inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Ficha rápida
            </span>
            <span className="font-mono-ui rounded-full bg-[var(--mint-soft)]/70 px-2.5 py-0.5 text-[10px] font-medium text-[var(--forest)]">
              PORTAFOLIO
            </span>
          </div>

          <dl className="grid gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)]/70 pb-3">
              <dt className="font-mono-ui text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-text)]">
                Enfoque
              </dt>
              <dd className="text-right text-[13.5px] font-bold text-[var(--plum)]">
                Full Stack &amp; UI/UX
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)]/70 pb-3">
              <dt className="font-mono-ui text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-text)]">
                Formación
              </dt>
              <dd className="text-right text-[13.5px] font-bold text-[var(--plum)]">
                Lic. en Informática · En curso
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)]/70 pb-3">
              <dt className="font-mono-ui text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-text)]">
                Proyectos
              </dt>
              <dd className="text-right text-[13.5px] font-bold text-[var(--plum)]">
                {completedCount} completados · {inProgressCount} en proceso
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 pt-0.5">
              <dt className="font-mono-ui text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-text)]">
                Código
              </dt>
              <dd>
                <a
                  href={CONTACT_INFO.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f2c4d6] bg-white px-3 py-1 text-[12.5px] font-bold text-[var(--berry-deep)] transition-colors hover:border-[var(--berry)] hover:bg-[var(--petal)]/40"
                >
                  <GitHubBrandIcon className="h-3.5 w-3.5" />
                  <span>{CONTACT_INFO.githubHandle}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
