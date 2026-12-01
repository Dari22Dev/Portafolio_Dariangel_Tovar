"use client";

import { ArrowDown, ArrowUpRight, LayoutGrid, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import {
  CatMood,
  CatPawFoot,
  PawPrintIcon,
  PeekingTabbyCat,
  ProjectMiniArt,
  VendingCoilSvg,
} from "./KawaiiCatArt";

interface VendingMachineSectionProps {
  dispensed: ProjectItem[];
  isModalOpen?: boolean;
  onDispenseProject: (project: ProjectItem) => void;
}

export function VendingMachineSection({
  dispensed,
  isModalOpen = false,
  onDispenseProject,
}: VendingMachineSectionProps) {
  const [selected, setSelected] = useState<ProjectItem>(PROJECTS[0]);
  const [droppingNumber, setDroppingNumber] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"machine" | "grid">("machine");

  const dispenseTimerRef = useRef<number | null>(null);

  const catMood: CatMood = droppingNumber
    ? "dispensing"
    : selected
      ? "selected"
      : "idle";

  useEffect(() => {
    return () => {
      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
    };
  }, []);

  const handleDispense = useCallback(
    (projectOverride?: ProjectItem) => {
      const target = projectOverride ?? selected ?? PROJECTS[0];
      setSelected(target);

      if (droppingNumber) return;
      setDroppingNumber(target.number);

      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
      dispenseTimerRef.current = window.setTimeout(() => {
        setDroppingNumber(null);
        onDispenseProject(target);
        dispenseTimerRef.current = null;
      }, 430);
    },
    [droppingNumber, onDispenseProject, selected]
  );

  useEffect(() => {
    if (viewMode !== "machine" || isModalOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key >= "1" && e.key <= "5") {
        const idx = Number(e.key) - 1;
        const proj = PROJECTS[idx];
        if (proj) setSelected(proj);
      } else if (
        e.key === "Enter" &&
        target?.dataset?.vendingShortcut === "true"
      ) {
        e.preventDefault();
        handleDispense();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDispense, isModalOpen, viewMode]);

  const topShelf = PROJECTS.slice(0, 3);
  const bottomShelf = PROJECTS.slice(3, 5);

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="machine-title"
    >
      {/* Section Heading + View Mode Switch */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
            03 · portafolio interactivo
          </p>
          <h2
            id="machine-title"
            className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
          >
            La máquina de proyectos
          </h2>
          <p className="mt-1.5 max-w-[540px] text-justify text-[14.5px] leading-relaxed text-[var(--muted-text)]">
            Selecciona una cápsula y pulsa sacar (o haz doble clic) para ver su historia, vistas y tecnologías.
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 shadow-xs"
            role="group"
            aria-label="Modo de visualización de proyectos"
          >
            <button
              type="button"
              onClick={() => setViewMode("machine")}
              aria-pressed={viewMode === "machine"}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-all ${
                viewMode === "machine"
                  ? "bg-[var(--berry-deep)] text-white shadow-xs"
                  : "text-[var(--muted-text)] hover:text-[var(--plum)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Máquina</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-all ${
                viewMode === "grid"
                  ? "bg-[var(--berry-deep)] text-white shadow-xs"
                  : "text-[var(--muted-text)] hover:text-[var(--plum)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vista rápida</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        /* Vista Rápida Escaneable (sin píldoras verdes IA) */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_6px_20px_rgba(45,27,34,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e6bfd0]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {project.iconImage ? (
                      <Image
                        src={project.iconImage}
                        alt={`Ícono de ${project.name}`}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-[12px] object-cover shadow-xs"
                      />
                    ) : (
                      <span
                        className="grid h-11 w-11 place-items-center rounded-[12px] border border-white/90 shadow-xs"
                        style={{ backgroundColor: project.color }}
                      >
                        <ProjectMiniArt
                          type={project.visualType}
                          accentColor={project.accentColor}
                          className="h-8 w-8"
                        />
                      </span>
                    )}
                    <div>
                      <span className="font-mono-ui block text-[10px] font-medium text-[var(--muted-text)]">
                        {project.number} · {project.category}
                      </span>
                      <span
                        className={`font-mono-ui inline-flex items-center gap-1.5 text-[10px] ${
                          project.status === "in-progress"
                            ? "text-[var(--berry-deep)]"
                            : "text-[#356342]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "in-progress"
                              ? "bg-[var(--blush)]"
                              : "bg-[#6ea87a]"
                          }`}
                          aria-hidden="true"
                        />
                        {project.status === "in-progress"
                          ? "En proceso"
                          : "Completado"}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-[21px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                  {project.name}
                </h3>
                <p className="mt-2 text-justify text-[13.5px] leading-relaxed text-[var(--muted-text)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-ui rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10.5px] text-[var(--plum)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                <span className="font-mono-ui text-[10px] text-[var(--muted-text)]">
                  {project.year}
                </span>
                <button
                  type="button"
                  onClick={() => onDispenseProject(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-tint)] px-3.5 py-1.5 text-[12px] font-bold text-[var(--berry-deep)] transition-colors hover:bg-[var(--petal)]"
                >
                  <span>Ver ficha</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Clean, Refined Kawaii Vending Machine (5 Projects Only) */
        <div className="mx-auto max-w-[820px] pt-2">
          <div className="relative">
            {/* Super Cute Peeking Orange Tabby Cat on top bezel */}
            <div className="relative z-[4] -mb-[20px] flex justify-center sm:-mb-[24px]">
              <PeekingTabbyCat mood={catMood} />
            </div>

            {/* Soft Pastel Blush Cabinet */}
            <div
              className="relative z-[2] rounded-[28px] border-2 border-[#ffe2ee] p-3.5 pb-5 shadow-[0_12px_0_#d782a6,0_24px_46px_rgba(168,28,86,0.14),inset_0_2px_6px_rgba(255,255,255,0.8)] sm:p-5 sm:pb-6"
              style={{
                backgroundImage:
                  "linear-gradient(175deg, #ffe0ec 0%, #f7bdd5 48%, #eea2c2 100%)",
              }}
            >
              {/* Clean Minimal Marquee */}
              <div className="mb-3.5 flex items-center justify-between rounded-[14px] border border-white/55 bg-white/30 px-4 py-2 backdrop-blur-[2px]">
                <span className="text-[16px] font-extrabold tracking-[-0.03em] text-[#7a1e46] sm:text-[18px]">
                  michi<span className="text-[#c8437b]">stack</span>
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#92e1a1]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffe4a8]" />
                  <span className="h-2 w-2 rounded-full bg-[#fc5b9e]" />
                </div>
              </div>

              {/* 2-Column Body: Glass Showcase (5 real projects) + Simple Control Panel */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.75fr_1fr] md:items-stretch">
                {/* LEFT: Clean 2-Shelf Illuminated Showcase */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border-[6px] border-[#fff7f2] bg-gradient-to-b from-[#fffcf9] via-[#fffefe] to-[#fdf3f7] p-3.5 pb-4 shadow-[inset_0_5px_14px_rgba(45,27,34,0.08)] sm:border-[7px] sm:p-4">
                  {/* Subtle top light bar */}
                  <div
                    className="pointer-events-none absolute top-0 right-6 left-6 h-1.5 rounded-b-full bg-gradient-to-r from-transparent via-[#fff4c4] to-transparent"
                    aria-hidden="true"
                  />

                  {/* Subtle glass reflection */}
                  <div
                    className="pointer-events-none absolute -top-10 left-8 h-[165%] w-[44px] rotate-[22deg] bg-white/40"
                    aria-hidden="true"
                  />

                  {/* Shelf A: 3 Completed Projects */}
                  <div className="relative z-[2] pt-1">
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      {topShelf.map((project) => (
                        <CapsuleSlot
                          key={project.number}
                          project={project}
                          isSelected={selected.number === project.number}
                          isDropping={droppingNumber === project.number}
                          onSelect={() => setSelected(project)}
                          onDoubleClick={() => handleDispense(project)}
                        />
                      ))}
                    </div>
                    <ShelfRail codes={topShelf.map((p) => p.number)} />
                  </div>

                  {/* Shelf B: 2 In-Progress Projects Centered (No 6th empty slot!) */}
                  <div className="relative z-[2] mt-4">
                    <div className="mx-auto grid max-w-[68%] grid-cols-2 gap-2.5 sm:gap-3">
                      {bottomShelf.map((project) => (
                        <CapsuleSlot
                          key={project.number}
                          project={project}
                          isSelected={selected.number === project.number}
                          isDropping={droppingNumber === project.number}
                          onSelect={() => setSelected(project)}
                          onDoubleClick={() => handleDispense(project)}
                        />
                      ))}
                    </div>
                    <ShelfRail codes={bottomShelf.map((p) => p.number)} centered />
                  </div>
                </div>

                {/* RIGHT: Clean & Intuitive Control Column */}
                <div className="flex flex-col justify-between gap-3.5 rounded-[20px] border border-white/55 bg-white/28 p-3.5 shadow-[inset_0_1px_4px_rgba(255,255,255,0.45)] sm:p-4">
                  {/* Compact OLED Selection Display */}
                  <div className="led-screen rounded-[14px] border border-[#f5b4cf] px-3.5 py-3 shadow-[inset_0_3px_10px_rgba(0,0,0,0.55)]">
                    <p className="font-mono-ui truncate text-[12.5px] font-medium text-[#b5ffc3]">
                      {droppingNumber
                        ? "SACANDO CÁPSULA..."
                        : `${selected.number} · ${selected.shortName.toUpperCase()}`}
                    </p>
                    <p className="font-mono-ui mt-1 truncate text-[10px] text-[#ffe4a8]/90">
                      {selected.status === "in-progress"
                        ? `${selected.category} · En proceso`
                        : selected.category}
                    </p>
                  </div>

                  {/* Simple 5-Key Keypad (01–05) */}
                  <div>
                    <div
                      className="grid grid-cols-5 gap-1.5 md:grid-cols-3 md:gap-2"
                      role="group"
                      aria-label="Seleccionar proyecto"
                    >
                      {PROJECTS.map((project) => {
                        const isActive = selected.number === project.number;
                        return (
                          <button
                            key={project.number}
                            type="button"
                            data-vending-shortcut="true"
                            onClick={() => setSelected(project)}
                            aria-label={`Elegir ${project.number}: ${project.name}`}
                            aria-pressed={isActive}
                            className={`font-mono-ui grid h-10 cursor-pointer place-items-center rounded-[11px] border-2 text-[12px] font-medium transition-all duration-150 ${
                              isActive
                                ? "-translate-y-0.5 border-[var(--berry-deep)] bg-[var(--berry-deep)] text-white shadow-[0_3px_0_#6d1037]"
                                : "border-white/90 bg-[#fffaf6] text-[var(--berry-deep)] shadow-[0_3px_0_#d07a9f] hover:-translate-y-0.5 hover:bg-white"
                            }`}
                          >
                            {project.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Project Quick Preview Note */}
                  <p className="hidden text-justify text-[12px] leading-relaxed text-[#6b2646] md:block">
                    {selected.summary}
                  </p>

                  {/* Primary Tactile Dispense Button */}
                  <button
                    type="button"
                    onClick={() => handleDispense()}
                    disabled={Boolean(droppingNumber)}
                    className="font-mono-ui flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[13px] border border-[#f9a5c7] bg-gradient-to-b from-[#e44e8d] to-[#c93372] text-[12px] font-medium tracking-[0.06em] text-white shadow-[0_4px_0_#8f1d4e,0_8px_18px_rgba(168,28,86,0.22)] transition-all duration-150 hover:translate-y-[1px] hover:brightness-105 active:translate-y-[4px] active:shadow-none disabled:cursor-wait disabled:opacity-90"
                  >
                    <PawPrintIcon className="h-4 w-4 text-[#fff3f8]" />
                    <span>SACAR PROYECTO</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Minimal Pickup Chute */}
              <div className="relative mx-auto mt-4 grid h-[42px] w-[72%] max-w-[380px] place-items-center rounded-t-[8px] rounded-b-[16px] border border-white/55 bg-gradient-to-b from-[#c86a93] to-[#a94d76] shadow-[inset_0_6px_12px_rgba(45,27,34,0.38)]">
                <div
                  className={`flex h-[18px] w-[78%] items-center justify-center rounded-b-[9px] border-t border-white/25 bg-[#833257]/85 transition-transform duration-300 ${
                    droppingNumber ? "animate-flap-swing" : ""
                  }`}
                >
                  <span className="font-mono-ui text-[8.5px] tracking-[0.18em] text-[#ffe1ee]/85">
                    PUSH
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Cat-Paw Feet */}
            <div
              className="mx-auto flex w-[70%] justify-between px-4 sm:w-[64%]"
              aria-hidden="true"
            >
              <CatPawFoot />
              <CatPawFoot />
            </div>
          </div>
        </div>
      )}

      {/* Dispensed Collection Row */}
      {dispensed.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--muted-text)]">
              Explorados recientemente
            </span>
            {dispensed.map((project) => (
              <button
                key={project.number}
                type="button"
                onClick={() => onDispenseProject(project)}
                className="animate-collected-pop inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pr-3 pl-1 text-[12px] font-semibold text-[var(--plum)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--blush)] hover:bg-[var(--surface-tint)]"
              >
                {project.iconImage ? (
                  <Image
                    src={project.iconImage}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <i
                    className="font-mono-ui grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold not-italic text-[var(--plum)]"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.mark}
                  </i>
                )}
                <span>{project.shortName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--berry-deep)]" aria-hidden="true" />
              </button>
            ))}
          </div>

          <span className="font-mono-ui text-[10px] font-medium text-[var(--muted-text)]">
            {dispensed.length} / {PROJECTS.length}
          </span>
        </div>
      )}
    </section>
  );
}

function CapsuleSlot({
  project,
  isSelected,
  isDropping,
  onSelect,
  onDoubleClick,
}: {
  project: ProjectItem;
  isSelected: boolean;
  isDropping: boolean;
  onSelect: () => void;
  onDoubleClick: () => void;
}) {
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        data-vending-shortcut="true"
        onClick={onSelect}
        onDoubleClick={onDoubleClick}
        aria-label={`Seleccionar ${project.number}: ${project.name}`}
        aria-pressed={isSelected}
        className={`group relative flex h-[132px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[14px] border p-2 text-[var(--plum)] transition-all duration-200 sm:h-[144px] sm:p-2.5 ${
          isDropping ? "animate-capsule-drop" : ""
        } ${
          isSelected
            ? "-translate-y-1 border-[var(--berry-deep)] ring-2 ring-[var(--berry)]/70 ring-offset-2 ring-offset-[#fffaf6] shadow-[0_8px_18px_rgba(168,28,86,0.2)]"
            : "border-white/95 shadow-[0_4px_10px_rgba(45,27,34,0.08)] hover:-translate-y-0.5 hover:shadow-[0_7px_14px_rgba(45,27,34,0.12)]"
        }`}
        style={{
          background: `linear-gradient(160deg, #ffffff 0%, ${project.color} 88%)`,
        }}
      >
        <div className="relative z-[1] flex w-full items-center justify-between gap-1">
          <span className="font-mono-ui rounded-full bg-white/85 px-1.5 py-0.5 text-[9px] font-medium text-[var(--plum)]">
            {project.number}
          </span>
          {project.status === "in-progress" && (
            <span className="font-mono-ui rounded-full bg-white/85 px-1.5 py-0.5 text-[7.5px] font-medium text-[var(--berry-deep)]">
              En proceso
            </span>
          )}
        </div>

        {project.iconImage ? (
          <span className="relative z-[1] h-[54px] w-[54px] overflow-hidden rounded-2xl border border-white/90 shadow-[0_3px_8px_rgba(45,27,34,0.1)] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={project.iconImage}
              alt={`Ícono de ${project.name}`}
              width={54}
              height={54}
              className="h-full w-full object-cover"
            />
          </span>
        ) : (
          <span className="relative z-[1] grid h-[50px] w-[50px] place-items-center rounded-2xl border border-white/90 bg-white/88 shadow-[0_3px_8px_rgba(45,27,34,0.07)] transition-transform duration-200 group-hover:scale-105">
            <ProjectMiniArt
              type={project.visualType}
              accentColor={project.accentColor}
              className="h-8 w-8"
            />
          </span>
        )}

        <span className="relative z-[1] line-clamp-2 text-center text-[10.5px] font-bold leading-tight text-[var(--plum)] sm:text-[11px]">
          {project.shortName}
        </span>
      </button>

      <div className="mt-1">
        <VendingCoilSvg active={isSelected} />
      </div>
    </div>
  );
}

function ShelfRail({
  codes,
  centered = false,
}: {
  codes: string[];
  centered?: boolean;
}) {
  return (
    <div
      className={`mt-1 flex items-center rounded-full border border-[#edd8e0] bg-gradient-to-b from-[#fffaf7] to-[#f0dce3] px-3 py-1 shadow-[0_2px_0_#dec2cd] ${
        centered ? "justify-center gap-20 sm:gap-28" : "justify-around"
      }`}
      aria-hidden="true"
    >
      {codes.map((code) => (
        <span
          key={code}
          className="font-mono-ui rounded bg-[#3b212c] px-2 py-0.5 text-[8.5px] font-medium tracking-[0.08em] text-[#fff6fa]"
        >
          {code}
        </span>
      ))}
    </div>
  );
}
