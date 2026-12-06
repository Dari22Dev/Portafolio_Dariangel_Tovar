"use client";

import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONTACT_INFO, type ProjectItem } from "@/data/portfolio";
import { AboutCapabilitiesSection } from "./AboutCapabilitiesSection";
import { HeroSection } from "./HeroSection";
import { CatForestIntro } from "./intro/CatForestIntro";
import { GitHubBrandIcon } from "./KawaiiCatArt";
import { Navbar } from "./Navbar";
import { ContactDialog, ProjectDialog } from "./PortfolioModals";
import { TechSnakeSection } from "./TechSnakeSection";
import { TimelineSection } from "./TimelineSection";
import { VendingMachineSection } from "./VendingMachineSection";

export function PortfolioPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [dispensed, setDispensed] = useState<ProjectItem[]>([]);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  function handleReplayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  }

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
    <>
      {showIntro && (
        <CatForestIntro
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      <main className="mx-auto max-w-[1320px] px-5 sm:px-[7.2%] xl:px-[9%]">
      {/* Sticky Editorial Navigation */}
      <Navbar onOpenContact={() => setContactOpen(true)} />

      {/* Hero / Intro */}
      <HeroSection onOpenContact={() => setContactOpen(true)} />

      {/* 01 / Sobre mí + Enfoque */}
      <AboutCapabilitiesSection />

      {/* 02 / Herramientas y tecnologías — Fluid Organic Snake + Resumen */}
      <TechSnakeSection />

      {/* 03 / La máquina de proyectos */}
      <VendingMachineSection
        dispensed={dispensed}
        isModalOpen={showIntro || Boolean(activeProject) || contactOpen}
        onDispenseProject={handleDispenseProject}
      />

      {/* 04 / Formación y enfoque */}
      <TimelineSection />

      {/* Professional Editorial Footer */}
      <footer
        id="contacto"
        className="border-t border-[var(--border)] pt-12 pb-8"
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
          <div>
            <p className="font-mono-ui mb-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--forest)]">
              contacto
            </p>
            <h2 className="font-display mb-3 text-[clamp(28px,4vw,40px)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--plum)]">
              ¿Conversemos sobre un proyecto o una oportunidad?
            </h2>
            <p className="mb-6 max-w-[520px] text-justify text-[14.5px] leading-[1.75] text-[var(--muted-text)]">
              Disponible para colaborar en proyectos web y móviles, pasantías o
              posiciones junior donde pueda aportar criterio visual y código
              ordenado.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_INFO.mailtoHref}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[11px] bg-[var(--forest)] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_18px_rgba(28,87,45,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#246b38]"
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
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[11px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[12.5px] font-semibold text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--matcha)] hover:bg-[#f4fcf5] hover:text-[var(--forest)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--forest)]" aria-hidden="true" />
                    <span className="text-[var(--forest)]">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <p className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted-text)]">
              Canales directos
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
              <a
                href={CONTACT_INFO.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12.5px] font-semibold text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--forest)] hover:bg-[#f2fbf3] hover:text-[var(--forest)]"
              >
                <GitHubBrandIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#efc4d5] bg-[var(--surface-tint)] px-3.5 text-[12.5px] font-bold text-[var(--berry-deep)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--petal)]/60"
              >
                <span>WhatsApp y Gmail</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="font-mono-ui mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-4 text-[10.5px] tracking-[0.06em] text-[var(--muted-text)] sm:flex-row sm:items-center sm:justify-between">
          <span suppressHydrationWarning>
            © {currentYear} Dariangel Tovar
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--forest)] transition-colors hover:text-[var(--berry-deep)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Repetir intro</span>
            </button>
            <span>DESARROLLADORA FULL STACK · UI/UX</span>
          </div>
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
    </>
  );
}
