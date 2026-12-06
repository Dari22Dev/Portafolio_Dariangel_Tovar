"use client";

import { ArrowUpRight, Mail, RotateCcw } from "lucide-react";
import { useState } from "react";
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

  function handleReplayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  }

  function handleDispenseProject(project: ProjectItem) {
    setActiveProject(project);
    setDispensed((prev) =>
      prev.some((p) => p.number === project.number) ? prev : [...prev, project]
    );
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
        <HeroSection />

        {/* 01 / Sobre mí + Enfoque */}
        <AboutCapabilitiesSection />

        {/* 02 / Herramientas y tecnologías — Fluid Organic Snake + Resumen */}
        <TechSnakeSection isIntroActive={showIntro} />

        {/* 03 / Formación y enfoque */}
        <TimelineSection />

        {/* 04 / La máquina de proyectos */}
        <VendingMachineSection
          dispensed={dispensed}
          isModalOpen={showIntro || Boolean(activeProject) || contactOpen}
          onDispenseProject={handleDispenseProject}
        />

        {/* Clean Minimal Footer */}
        <footer
          id="contacto"
          className="border-t border-[var(--border)] pt-10 pb-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-tight tracking-[-0.02em] text-[var(--rose-mid)]">
                ¿Tienes un proyecto en mente?
              </h2>
              <a
                href={CONTACT_INFO.mailtoHref}
                className="mt-1.5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[var(--matcha-ink)] transition-colors hover:text-[var(--rose-mid)] hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[11px] bg-[var(--matcha-ink)] px-4 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(59,122,74,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#31683e]"
              >
                <span>Hablemos</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={CONTACT_INFO.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[11px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[13px] font-semibold text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--rose-mid)] hover:text-[var(--rose-mid)]"
              >
                <GitHubBrandIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="font-mono-ui mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-[11px] tracking-[0.04em] text-[var(--muted-text)]">
            <span suppressHydrationWarning>
              © {currentYear} Dariangel Tovar
            </span>
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-[var(--matcha-ink)] transition-colors hover:text-[var(--rose-mid)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Repetir intro</span>
            </button>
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
