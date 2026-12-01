"use client";

import { ArrowUpRight, Check, Copy, Heart, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONTACT_INFO, type ProjectItem } from "@/data/portfolio";
import { AboutCapabilitiesSection } from "./AboutCapabilitiesSection";
import { HeroSection } from "./HeroSection";
import { GitHubBrandIcon } from "./KawaiiCatArt";
import { Navbar } from "./Navbar";
import { ContactDialog, ProjectDialog } from "./PortfolioModals";
import { TechSnakeSection } from "./TechSnakeSection";
import { TimelineSection } from "./TimelineSection";
import { VendingMachineSection } from "./VendingMachineSection";

export function PortfolioPage() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [dispensed, setDispensed] = useState<ProjectItem[]>([]);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function handleDispenseProject(project: ProjectItem) {
    setActiveProject(project);
    setDispensed((prev) =>
      prev.some((p) => p.number === project.number) ? prev : [...prev, project]
    );
  }

  async function handleCopyFooterEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopiedEmail(false);
    }
  }

  const currentYear = new Date().getFullYear();

  return (
    <main className="mx-auto max-w-[1320px] px-5 sm:px-[7.2%] xl:px-[9%]">
      {/* Sticky Editorial Navigation */}
      <Navbar onOpenContact={() => setContactOpen(true)} />

      {/* Hero / Intro */}
      <HeroSection onOpenContact={() => setContactOpen(true)} />

      {/* 01 / Sobre mí + Pilares de enfoque */}
      <AboutCapabilitiesSection />

      {/* 02 / Herramientas y tecnologías — Fluid Organic Snake + Matriz */}
      <TechSnakeSection />

      {/* 03 / La máquina de proyectos — Kawaii Cat Vending Machine */}
      <VendingMachineSection
        dispensed={dispensed}
        isModalOpen={Boolean(activeProject) || contactOpen}
        onDispenseProject={handleDispenseProject}
      />

      {/* 04 / Formación y enfoque */}
      <TimelineSection />

      {/* Footer */}
      <footer
        id="contacto"
        className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-12 pb-8 sm:grid-cols-[1fr_auto] sm:items-end"
      >
        <div>
          <p className="font-mono-ui mb-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
            ¿hacemos algo bonito?
          </p>
          <h2 className="font-display mb-5 text-[clamp(30px,4.5vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--plum)]">
            Tu próxima idea
            <br />
            puede empezar aquí
            <span className="text-[var(--berry)]">.</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={CONTACT_INFO.mailtoHref}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[11px] bg-[var(--berry-deep)] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_18px_rgba(168,28,86,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[var(--berry)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyFooterEmail}
              aria-label={copiedEmail ? "Correo copiado" : "Copiar correo electrónico"}
              title="Copiar correo"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[11px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[12.5px] font-semibold text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--forest)]" aria-hidden="true" />
                  <span className="text-[var(--forest)]">Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="sm:self-center">
          <p className="text-[14px] leading-[1.75] text-[var(--muted-text)]">
            Siempre feliz de conocer gente
            <br />
            que está construyendo cosas lindas.
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={CONTACT_INFO.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub ${CONTACT_INFO.githubHandle}`}
              title={`GitHub · ${CONTACT_INFO.githubHandle}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--petal)]/60 hover:text-[var(--berry-deep)]"
            >
              <GitHubBrandIcon className="h-4 w-4" />
            </a>

            <a
              href={CONTACT_INFO.mailtoHref}
              aria-label="Correo electrónico"
              title="Enviar correo"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--petal)]/60 hover:text-[var(--berry-deep)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12px] font-bold text-[var(--berry-deep)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--petal)]/60"
            >
              <span>WhatsApp &amp; Gmail</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="font-mono-ui col-span-full mt-3 flex flex-col gap-2 border-t border-[var(--border)] pt-4 text-[10px] tracking-[0.06em] text-[var(--muted-text)] sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5" suppressHydrationWarning>
            © {currentYear} · Dariangel Tovar · hecho con
            <Heart
              className="h-3 w-3 fill-[var(--berry)] text-[var(--berry)]"
              aria-hidden="true"
            />
            y bastante café
          </span>
          <span>DISEÑADO Y DESARROLLADO CON CARIÑO</span>
        </div>
      </footer>

      {/* Modals */}
      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onContactClick={() => setContactOpen(true)}
      />
      <ContactDialog
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
