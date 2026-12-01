"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import {
  CatMiniBadge,
  CatMood,
  CatPawFoot,
  CatStickerBadge,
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
  const [selected, setSelected] = useState<ProjectItem | null>(PROJECTS[0]);
  const [droppingNumber, setDroppingNumber] = useState<string | null>(null);
  const [coinInserted, setCoinInserted] = useState(false);
  const [viewMode, setViewMode] = useState<"machine" | "grid">("machine");

  const dispenseTimerRef = useRef<number | null>(null);
  const coinTimerRef = useRef<number | null>(null);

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
      if (coinTimerRef.current !== null) {
        window.clearTimeout(coinTimerRef.current);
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
      }, 460);
    },
    [droppingNumber, onDispenseProject, selected]
  );

  function handleCoinTap() {
    setCoinInserted(true);
    if (coinTimerRef.current !== null) {
      window.clearTimeout(coinTimerRef.current);
    }
    coinTimerRef.current = window.setTimeout(() => {
      setCoinInserted(false);
      coinTimerRef.current = null;
    }, 900);
  }

  function handleRandomPick() {
    const pool =
      PROJECTS.length > 1 && selected
        ? PROJECTS.filter((p) => p.number !== selected.number)
        : PROJECTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelected(pick);
  }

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
        if (proj) {
          setSelected(proj);
        }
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

  const ledTitle = coinInserted
    ? "+1 MICHICOIN"
    : droppingNumber
      ? "DISPENSANDO..."
      : selected
        ? `${selected.slotCode} · ${selected.shortName.toUpperCase()}`
        : "ELIGE 01–05";

  const ledStatus = coinInserted
    ? "FREE PLAY ACTIVADO"
    : droppingNumber
      ? "ABRIENDO COMPUERTA"
      : selected
        ? selected.status === "in-progress"
          ? "ESTADO: EN PROCESO"
          : "ESTADO: LISTO"
        : "TECLAS 1–5 · ENTER";

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="machine-title"
    >
      {/* Section Heading + View Mode Switch */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
            03 / proyectos
          </p>
          <h2
            id="machine-title"
            className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
          >
            La máquina de proyectos
          </h2>
          <p className="mt-1.5 max-w-[560px] text-[14.5px] leading-relaxed text-[var(--muted-text)]">
            Elige una cápsula para descubrir su enfoque, tecnologías y detalles, o cambia a vista rápida para escanear todos a la vez.
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="font-mono-ui text-[10px] font-medium tracking-[0.12em] text-[var(--muted-text)]">
            {PROJECTS.length.toString().padStart(2, "0")} PROYECTOS
          </span>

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
        /* Vista Rápida Escaneable para Reclutadores */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const isExplored = dispensed.some((p) => p.number === project.number);
            return (
              <article
                key={project.number}
                className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_8px_24px_rgba(45,27,34,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blush)] hover:shadow-[0_14px_30px_rgba(168,28,86,0.1)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-[12px] border border-white/80 shadow-xs"
                        style={{ backgroundColor: project.color }}
                      >
                        <ProjectMiniArt
                          type={project.visualType}
                          accentColor={project.accentColor}
                          className="h-8 w-8"
                        />
                      </span>
                      <div>
                        <span className="font-mono-ui block text-[10px] font-medium text-[var(--muted-text)]">
                          {project.number} · {project.slotCode}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--berry-deep)]">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`font-mono-ui rounded-full px-2.5 py-0.5 text-[9.5px] font-medium ${
                        project.status === "in-progress"
                          ? "border border-[#ddd0f8] bg-[#f4f0ff] text-[#5b35b5]"
                          : "border border-[var(--matcha)] bg-[#e8ffec] text-[var(--forest)]"
                      }`}
                    >
                      {project.status === "in-progress"
                        ? "En proceso"
                        : "Completado"}
                    </span>
                  </div>

                  <h3 className="font-display text-[21px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted-text)]">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-ui rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-[10.5px] text-[var(--plum)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                  <span className="font-mono-ui text-[10px] text-[var(--muted-text)]">
                    {isExplored ? "✓ Explorado" : project.year}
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
            );
          })}
        </div>
      ) : (
        <>
          {/* Compact 1-row Matcha Guide Strip */}
          <div
            className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--matcha)] bg-gradient-to-r from-[#e3ffe7] via-[#efffef] to-[#ddfde2] px-4 py-3 text-[var(--forest)] shadow-[0_4px_14px_rgba(28,87,45,0.05)] sm:mb-10 sm:px-5"
            aria-label="Cómo usar la máquina"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
              <span className="inline-flex items-center gap-2">
                <span className="font-mono-ui grid h-5 w-5 place-items-center rounded-full bg-[var(--forest)] text-[9.5px] font-medium text-[#eaffed]">
                  01
                </span>
                <strong>Elige un slot</strong>
                <span className="hidden text-[#356b45] md:inline">
                  en la vitrina o teclado
                </span>
              </span>
              <span className="hidden text-[#6eb582] sm:inline" aria-hidden="true">
                →
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-mono-ui grid h-5 w-5 place-items-center rounded-full bg-[var(--forest)] text-[9.5px] font-medium text-[#eaffed]">
                  02
                </span>
                <strong>Pulsa sacar</strong>
                <span className="hidden text-[#356b45] md:inline">
                  para dispensar la cápsula
                </span>
              </span>
              <span className="hidden text-[#6eb582] sm:inline" aria-hidden="true">
                →
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-mono-ui grid h-5 w-5 place-items-center rounded-full bg-[var(--forest)] text-[9.5px] font-medium text-[#eaffed]">
                  03
                </span>
                <strong>Explora la ficha</strong>
              </span>
            </div>

            <span className="font-mono-ui hidden rounded-full border border-[#a5dfa9] bg-white/75 px-2.5 py-0.5 text-[10px] font-medium text-[var(--forest)] lg:inline-block">
              ATAJO: TECLAS 1–5
            </span>
          </div>

          {/* Kawaii Cat Vending Machine (2-Column Cabinet) */}
          <div className="mx-auto max-w-[880px] pt-2">
            <div className="relative">
              {/* Peeking Kawaii Orange Tabby Cat on top bezel */}
              <div className="relative z-[4] -mb-[14px] flex justify-center">
                <PeekingTabbyCat mood={catMood} />
              </div>

              {/* Main Vending Machine Cabinet */}
              <div
                className="relative z-[2] rounded-[30px] border-2 border-[#ffc6dc] p-3.5 pb-5 shadow-[0_14px_0_#c6477b,0_28px_52px_rgba(168,28,86,0.22),inset_0_2px_6px_rgba(255,255,255,0.75)] sm:p-6 sm:pb-6"
                style={{
                  backgroundImage:
                    "linear-gradient(175deg, #ffaccf 0%, #f784b4 42%, #e45e96 100%)",
                }}
              >
                {/* Top Metallic Trim Highlight */}
                <div
                  className="pointer-events-none absolute top-2 right-8 left-8 h-[3px] rounded-full bg-white/45"
                  aria-hidden="true"
                />

                {/* Top Marquee Header */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[16px] border border-white/45 bg-gradient-to-r from-[#a81c56]/35 via-[#b92764]/28 to-[#a81c56]/35 px-4 py-2.5 text-[#fffaf6] shadow-[inset_0_1px_2px_rgba(255,255,255,0.3)] backdrop-blur-[2px]">
                  <span className="flex items-center gap-2 text-[17px] font-extrabold tracking-[-0.04em] sm:text-[19px]">
                    <CatMiniBadge />
                    <span>
                      michi<span className="text-[#ffe4a8]">stack</span>
                    </span>
                    <span className="font-mono-ui hidden rounded-full border border-white/30 bg-white/15 px-2 py-0.5 text-[9px] font-medium tracking-[0.08em] text-[#fff8f3] sm:inline-block">
                      SERIE 2026
                    </span>
                  </span>

                  <div className="flex items-center gap-2.5">
                    <span className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                      <span className="animate-led-pulse h-2 w-2 rounded-full bg-[#b5ffc3] shadow-[0_0_7px_#46fd68]" />
                      <span
                        className="animate-led-pulse h-2 w-2 rounded-full bg-[#ffe4a8] shadow-[0_0_7px_#ffe4a8]"
                        style={{ animationDelay: "0.4s" }}
                      />
                      <span
                        className="animate-led-pulse h-2 w-2 rounded-full bg-[#ffcbe1] shadow-[0_0_7px_#ffcbe1]"
                        style={{ animationDelay: "0.8s" }}
                      />
                    </span>
                    <span className="font-mono-ui flex items-center gap-1.5 text-[9.5px] font-medium tracking-[0.11em] text-[#fff8f3]">
                      05 CAPSULES
                      <Heart className="h-3 w-3 fill-[#ffcbe1] text-[#ffcbe1]" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Cabinet Body: Left Illuminated Showcase + Right Control Tower */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.68fr_1fr] md:items-stretch">
                  {/* LEFT: Illuminated Glass Showcase (2 Shelves) */}
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border-[6px] border-[#fff4ec] bg-gradient-to-b from-[#fffaf6] via-[#fffdfd] to-[#fcebf2] p-3.5 pb-4 shadow-[inset_0_6px_18px_rgba(45,27,34,0.12),0_2px_0_rgba(255,255,255,0.9)] sm:border-[8px] sm:p-4">
                    {/* Interior Top Warm LED Light Bar */}
                    <div
                      className="pointer-events-none absolute top-0 right-4 left-4 h-2 rounded-b-full bg-gradient-to-r from-[#fff3b0]/40 via-[#fffbe0]/95 to-[#fff3b0]/40 shadow-[0_4px_14px_rgba(255,232,165,0.65)]"
                      aria-hidden="true"
                    />

                    {/* Subtle Diagonal Glass Reflections */}
                    <div
                      className="pointer-events-none absolute -top-10 left-8 h-[165%] w-[52px] rotate-[22deg] bg-white/45"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -top-10 left-[82px] h-[165%] w-[14px] rotate-[22deg] bg-white/30"
                      aria-hidden="true"
                    />

                    {/* Shelf A: Projects 01 - 03 */}
                    <div className="relative z-[2] pt-2">
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                        {topShelf.map((project) => (
                          <CapsuleSlot
                            key={project.number}
                            project={project}
                            isSelected={selected?.number === project.number}
                            isDropping={droppingNumber === project.number}
                            isDispensed={dispensed.some(
                              (d) => d.number === project.number
                            )}
                            onSelect={() => setSelected(project)}
                          />
                        ))}
                      </div>
                      <ShelfRail codes={topShelf.map((p) => p.slotCode)} />
                    </div>

                    {/* Shelf B: Projects 04 - 05 + B3 Coming Soon Slot */}
                    <div className="relative z-[2] mt-4">
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                        {bottomShelf.map((project) => (
                          <CapsuleSlot
                            key={project.number}
                            project={project}
                            isSelected={selected?.number === project.number}
                            isDropping={droppingNumber === project.number}
                            isDispensed={dispensed.some(
                              (d) => d.number === project.number
                            )}
                            onSelect={() => setSelected(project)}
                          />
                        ))}

                        {/* Decorative B3 Frosted Slot for balanced 3x2 showcase */}
                        <div className="flex flex-col items-center">
                          <div className="flex h-[136px] w-full flex-col items-center justify-between rounded-[14px] border border-dashed border-[#e5c9d4] bg-[#fff5f9]/70 p-2.5 text-center sm:h-[146px]">
                            <div className="flex w-full items-center justify-between">
                              <span className="font-mono-ui rounded-full bg-white/80 px-2 py-0.5 text-[9px] text-[var(--muted-text)]">
                                06
                              </span>
                              <span className="h-2 w-2 rounded-full bg-[#ebd5de]" />
                            </div>
                            <div className="grid h-11 w-11 place-items-center rounded-full border border-dashed border-[#dfb7c6] bg-white/70 text-[var(--berry-deep)]/55">
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <span className="font-mono-ui text-[9.5px] font-medium tracking-[0.06em] text-[var(--muted-text)]">
                              PRÓXIMO PROYECTO
                            </span>
                          </div>
                          <div className="mt-1 opacity-45">
                            <VendingCoilSvg />
                          </div>
                        </div>
                      </div>
                      <ShelfRail codes={["B1", "B2", "B3"]} />
                    </div>
                  </div>

                  {/* RIGHT: Vertical Control Tower */}
                  <div className="flex flex-col justify-between gap-3.5 rounded-[20px] border border-white/40 bg-gradient-to-b from-[#a81c56]/28 to-[#8d1546]/32 p-3.5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.25)] sm:p-4">
                    {/* OLED Status Screen */}
                    <div className="led-screen rounded-[14px] border-2 border-[#f89ec4]/60 px-3.5 py-3 shadow-[inset_0_3px_10px_rgba(0,0,0,0.65),0_1px_0_rgba(255,255,255,0.25)]">
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="font-mono-ui text-[8.5px] tracking-[0.14em] text-[#92e1a1]/80">
                          DISPLAY · MICHI-OS
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#46fd68] shadow-[0_0_6px_#46fd68]" />
                      </div>
                      <p className="font-mono-ui truncate text-[13px] font-medium text-[#b5ffc3]">
                        {ledTitle}
                      </p>
                      <p className="font-mono-ui mt-0.5 truncate text-[10px] text-[#ffe4a8]/90">
                        {ledStatus}
                      </p>
                    </div>

                    {/* Mechanical Keypad 01–05 + Random */}
                    <div>
                      <p className="font-mono-ui mb-2 text-[9px] font-medium uppercase tracking-[0.12em] text-[#fff3f8]/90">
                        Teclado de selección
                      </p>
                      <div
                        className="grid grid-cols-3 gap-2"
                        role="group"
                        aria-label="Teclado numérico de proyectos"
                      >
                        {PROJECTS.map((project) => {
                          const isActive = selected?.number === project.number;
                          return (
                            <button
                              key={project.number}
                              type="button"
                              data-vending-shortcut="true"
                              onClick={() => setSelected(project)}
                              aria-label={`Elegir ${project.slotCode}: ${project.name}`}
                              aria-pressed={isActive}
                              className={`font-mono-ui flex h-10 cursor-pointer flex-col items-center justify-center rounded-[11px] border-2 text-[11px] font-medium transition-all duration-150 ${
                                isActive
                                  ? "-translate-y-0.5 border-[#46fd68] bg-[var(--mint-soft)] text-[var(--forest)] shadow-[0_3px_0_#1c572d,0_0_10px_rgba(70,253,104,0.4)]"
                                  : "border-white/80 bg-[#fff8f2] text-[var(--berry-deep)] shadow-[0_3px_0_#a81c56] hover:-translate-y-0.5 hover:bg-[var(--mint-soft)] hover:text-[var(--forest)]"
                              }`}
                            >
                              <span>{project.number}</span>
                              <span className="text-[8px] opacity-75">
                                {project.slotCode}
                              </span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          data-vending-shortcut="true"
                          onClick={handleRandomPick}
                          title="Elegir un proyecto al azar"
                          aria-label="Elegir proyecto al azar"
                          className="font-mono-ui flex h-10 cursor-pointer flex-col items-center justify-center rounded-[11px] border-2 border-[#ffe4a8] bg-[#fff5dc] text-[11px] font-bold text-[#9e5116] shadow-[0_3px_0_#a81c56] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#ffe8b5] active:translate-y-0.5"
                        >
                          <span>★</span>
                          <span className="text-[8px]">AZAR</span>
                        </button>
                      </div>
                    </div>

                    {/* Coin Slot + Enamel Cat Pin */}
                    <div className="flex items-center justify-between gap-3 rounded-[14px] border border-white/30 bg-[#8d1546]/35 px-3 py-2.5">
                      <button
                        type="button"
                        onClick={handleCoinTap}
                        className="group relative flex flex-1 cursor-pointer items-center gap-2.5 rounded-[10px] border border-white/25 bg-[#fff8f3]/12 px-2.5 py-2 text-left text-[#fffaf6] transition-transform active:scale-95"
                        title="Insertar monedita michi"
                      >
                        <div className="relative flex h-8 w-5 shrink-0 items-center justify-center rounded-[6px] border border-[#f5d2df] bg-gradient-to-b from-[#fff3eb] to-[#e6c3d1] shadow-inner">
                          <span
                            className={`h-5 w-[4px] rounded-full transition-colors ${
                              coinInserted
                                ? "bg-[#ffe4a8] shadow-[0_0_8px_#ffe4a8]"
                                : "bg-[#4a1029]"
                            }`}
                          />
                          {coinInserted && (
                            <span
                              className="animate-coin-drop pointer-events-none absolute -top-2 h-3.5 w-3.5 rounded-full border border-[#b3621e] bg-[#ffe4a8] shadow-xs"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono-ui flex items-center gap-1 text-[8.5px] font-medium tracking-[0.08em] text-[#ffe4a8]">
                            <PawPrintIcon className="h-2.5 w-2.5" />
                            INSERT COIN
                          </span>
                          <span className="block text-[10.5px] font-semibold text-white/90">
                            {coinInserted ? "¡Crédito listo!" : "Free play"}
                          </span>
                        </div>
                      </button>

                      <CatStickerBadge />
                    </div>

                    {/* Tactile Berry-Pink Dispense Button */}
                    <button
                      type="button"
                      onClick={() => handleDispense()}
                      disabled={Boolean(droppingNumber)}
                      className="font-mono-ui flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border border-[#ffc4dd] bg-gradient-to-b from-[#ff76b0] to-[#fc5b9e] text-[12px] font-medium tracking-[0.08em] text-white shadow-[0_5px_0_#a81c56,0_10px_20px_rgba(168,28,86,0.28)] transition-all duration-150 hover:translate-y-[2px] hover:brightness-[1.03] hover:shadow-[0_3px_0_#a81c56] active:translate-y-[5px] active:shadow-none disabled:cursor-wait disabled:opacity-90"
                    >
                      <PawPrintIcon className="h-4 w-4 text-[#fff3f8]" />
                      <span>¡SACAR PROYECTO!</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Full-Width Pickup Compartment Base */}
                <div className="mt-4 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto] sm:px-2">
                  <div className="relative mx-auto grid h-[48px] w-full max-w-[460px] place-items-center rounded-t-[10px] rounded-b-[18px] border border-[#ffb5d2]/75 bg-gradient-to-b from-[#b42c66] to-[#8f1d4e] shadow-[inset_0_8px_14px_rgba(45,27,34,0.48)] sm:mx-0">
                    <div
                      className={`flex h-[22px] w-[82%] items-center justify-center rounded-b-[10px] border-t border-white/25 bg-[#6a133a]/85 transition-transform duration-300 ${
                        droppingNumber ? "animate-flap-swing bg-[#881c4c]" : ""
                      }`}
                    >
                      <span className="font-mono-ui text-[9px] tracking-[0.2em] text-[#ffcbe1]/75">
                        PUSH · RECOGE AQUÍ
                      </span>
                    </div>

                    {droppingNumber && (
                      <Heart
                        className="animate-heart-float pointer-events-none absolute -top-2 h-6 w-6 fill-[#fffaf6] text-[#fffaf6]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Subtle Machine Ventilation Louvers */}
                  <div
                    className="hidden items-center gap-1.5 opacity-55 sm:flex"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-6 w-1.5 rounded-full bg-[#7c1542]/60 shadow-[inset_0_1px_1px_rgba(0,0,0,0.4)]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Cute Cat-Paw Feet */}
              <div
                className="mx-auto flex w-[74%] justify-between px-4 sm:w-[68%]"
                aria-hidden="true"
              >
                <CatPawFoot />
                <CatPawFoot />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Dispensed Collection Row */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3.5 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--muted-text)]">
            {dispensed.length > 0
              ? "TUS PROYECTOS RECIÉN SACADOS"
              : "TU COLECCIÓN APARECERÁ AQUÍ"}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {dispensed.map((project) => (
              <button
                key={project.number}
                type="button"
                onClick={() => onDispenseProject(project)}
                className="animate-collected-pop inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pr-3 pl-1 text-[12px] font-semibold text-[var(--plum)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--berry)] hover:bg-[var(--surface-tint)]"
              >
                <i
                  className="font-mono-ui grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold not-italic text-[var(--plum)]"
                  style={{ backgroundColor: project.color }}
                >
                  {project.mark}
                </i>
                <span>{project.shortName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--berry-deep)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <span className="font-mono-ui text-[10px] font-medium tracking-[0.08em] text-[var(--muted-text)]">
          {dispensed.length} / {PROJECTS.length} EXPLORADOS
        </span>
      </div>
    </section>
  );
}

function CapsuleSlot({
  project,
  isSelected,
  isDropping,
  isDispensed,
  onSelect,
}: {
  project: ProjectItem;
  isSelected: boolean;
  isDropping: boolean;
  isDispensed: boolean;
  onSelect: () => void;
}) {
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        data-vending-shortcut="true"
        onClick={onSelect}
        aria-label={`Seleccionar ${project.slotCode}: ${project.name}`}
        aria-pressed={isSelected}
        className={`group relative flex h-[136px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[14px] border p-2.5 text-[var(--plum)] transition-all duration-200 sm:h-[146px] ${
          isDropping ? "animate-capsule-drop" : ""
        } ${
          isSelected
            ? "-translate-y-1 border-[var(--berry)] ring-2 ring-[var(--berry)] ring-offset-2 ring-offset-[#fffaf6] shadow-[0_10px_18px_rgba(252,91,158,0.26)]"
            : "border-white/95 shadow-[0_5px_12px_rgba(45,27,34,0.1),inset_0_1px_5px_rgba(255,255,255,0.95)] hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(45,27,34,0.14)]"
        }`}
        style={{
          background: `linear-gradient(155deg, #ffffff 0%, ${project.color} 86%)`,
        }}
      >
        {/* Diagonal shine on capsule */}
        <span
          className="pointer-events-none absolute -top-10 -left-6 h-[200px] w-7 rotate-[24deg] bg-white/45 transition-transform duration-300 group-hover:translate-x-2"
          aria-hidden="true"
        />

        <div className="relative z-[1] flex w-full items-center justify-between gap-1">
          <span className="font-mono-ui rounded-full bg-white/85 px-1.5 py-0.5 text-[9px] font-medium text-[var(--plum)]">
            {project.number}
          </span>

          {project.status === "in-progress" ? (
            <span className="font-mono-ui rounded-full bg-white/85 px-1.5 py-0.5 text-[8px] font-medium text-[#5b35b5]">
              En proceso
            </span>
          ) : (
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                isSelected
                  ? "bg-[var(--mint-vivid)] shadow-[0_0_8px_var(--mint-vivid)]"
                  : isDispensed
                    ? "bg-[var(--matcha)]"
                    : "bg-white/75"
              }`}
              aria-hidden="true"
            />
          )}
        </div>

        <span className="relative z-[1] grid h-[52px] w-[52px] place-items-center rounded-2xl border border-white/90 bg-white/85 shadow-[0_3px_8px_rgba(45,27,34,0.08)] transition-transform duration-200 group-hover:scale-105">
          <ProjectMiniArt
            type={project.visualType}
            accentColor={project.accentColor}
            className="h-9 w-9"
          />
        </span>

        <span className="relative z-[1] line-clamp-2 text-center text-[11px] font-bold leading-tight text-[var(--plum)]">
          {project.shortName}
        </span>
      </button>

      {/* Metal vending coil beneath capsule */}
      <div className="mt-1">
        <VendingCoilSvg active={isSelected} />
      </div>
    </div>
  );
}

function ShelfRail({ codes }: { codes: string[] }) {
  return (
    <div
      className="mt-1 flex items-center justify-around rounded-full border border-[#e7cfd7] bg-gradient-to-b from-[#fff8f4] to-[#ead2da] px-2 py-1 shadow-[0_3px_0_#d4b4c0]"
      aria-hidden="true"
    >
      {codes.map((code) => (
        <span
          key={code}
          className="font-mono-ui rounded bg-[#2d1b22] px-2 py-0.5 text-[8.5px] font-medium tracking-[0.08em] text-[#b5ffc3]"
        >
          {code}
        </span>
      ))}
    </div>
  );
}
