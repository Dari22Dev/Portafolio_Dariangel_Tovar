"use client";

import { ArrowDown, ArrowUpRight, LayoutGrid, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import {
  CatMood,
  PawPrintIcon,
  PeekingTabbyCat,
  ProjectMiniArt,
  VendingCoilSvg,
} from "./KawaiiCatArt";
import {
  playCatMeowChirp,
  playCoinInsertSound,
  playDispenseRevealSound,
  playSpringSound,
} from "./vendingAudio";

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
  const [coinInserted, setCoinInserted] = useState(false);
  const [coinAnimating, setCoinAnimating] = useState(false);
  const [dispenseStage, setDispenseStage] = useState<"idle" | "coin" | "dropping">("idle");
  const [droppingNumber, setDroppingNumber] = useState<string | null>(null);
  const [springPulseKey, setSpringPulseKey] = useState(0);
  const [viewMode, setViewMode] = useState<"machine" | "grid">("machine");

  const coinAnimTimerRef = useRef<number | null>(null);
  const coinTimerRef = useRef<number | null>(null);
  const dispenseTimerRef = useRef<number | null>(null);

  const isBusy = dispenseStage !== "idle";

  const catMood: CatMood =
    dispenseStage === "dropping" || dispenseStage === "coin"
      ? "dispensing"
      : selected
        ? "selected"
        : "idle";

  useEffect(() => {
    return () => {
      if (coinAnimTimerRef.current !== null) window.clearTimeout(coinAnimTimerRef.current);
      if (coinTimerRef.current !== null) window.clearTimeout(coinTimerRef.current);
      if (dispenseTimerRef.current !== null) window.clearTimeout(dispenseTimerRef.current);
    };
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelected(project);
    setSpringPulseKey((prev) => prev + 1);
    playSpringSound();
  }, []);

  const triggerCoinDropVisual = useCallback(() => {
    if (coinAnimTimerRef.current !== null) {
      window.clearTimeout(coinAnimTimerRef.current);
    }
    setCoinAnimating(true);
    coinAnimTimerRef.current = window.setTimeout(() => {
      setCoinAnimating(false);
      coinAnimTimerRef.current = null;
    }, 520);
  }, []);

  /** User manually clicks the "INSERT COIN" slot to load 1 token before dispensing */
  const handleInsertCoin = useCallback(() => {
    if (isBusy || coinInserted) return;
    playCoinInsertSound();
    triggerCoinDropVisual();
    setCoinInserted(true);
  }, [coinInserted, isBusy, triggerCoinDropVisual]);

  /** Runs the spring + winking cat "¡Miau!" + chute drop + modal reveal */
  const runDropSequence = useCallback(
    (target: ProjectItem) => {
      setDispenseStage("dropping");
      setDroppingNumber(target.number);
      setSpringPulseKey((prev) => prev + 1);
      playSpringSound();
      playCatMeowChirp();

      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
      dispenseTimerRef.current = window.setTimeout(() => {
        setDroppingNumber(null);
        setDispenseStage("idle");
        playDispenseRevealSound();
        onDispenseProject(target);
        dispenseTimerRef.current = null;
      }, 950);
    },
    [onDispenseProject]
  );

  /** Handles either "SACAR" (coin already inserted) or direct "RETIRAR" (auto coin + drop) */
  const handleDispense = useCallback(
    (projectOverride?: ProjectItem) => {
      if (isBusy) return;
      const target = projectOverride ?? selected ?? PROJECTS[0];
      setSelected(target);

      if (coinInserted && !projectOverride) {
        setCoinInserted(false);
        runDropSequence(target);
        return;
      }

      setCoinInserted(false);
      setDispenseStage("coin");
      playCoinInsertSound();
      triggerCoinDropVisual();

      if (coinTimerRef.current !== null) window.clearTimeout(coinTimerRef.current);
      coinTimerRef.current = window.setTimeout(() => {
        coinTimerRef.current = null;
        runDropSequence(target);
      }, 460);
    },
    [coinInserted, isBusy, runDropSequence, selected, triggerCoinDropVisual]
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
        if (proj) handleSelectProject(proj);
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
  }, [handleDispense, handleSelectProject, isModalOpen, viewMode]);

  const topShelf = PROJECTS.slice(0, 3);
  const bottomShelf = PROJECTS.slice(3, 5);

  return (
    <section
      id="proyectos"
      className="scroll-mt-20 border-t border-[var(--border)] py-10 sm:py-12"
      aria-labelledby="machine-title"
    >
      {/* Section Heading + View Mode Switch */}
      <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="machine-title"
            className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-[var(--matcha-ink)] sm:text-[32px]"
          >
            La máquina de proyectos
          </h2>
          <p className="mt-1 max-w-[540px] text-left text-[14px] leading-relaxed text-[var(--muted-text)]">
            Elige un proyecto y pulsa Retirar (o toca Insert Coin y luego Sacar).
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
                  ? "bg-[var(--rose-mid)] text-white shadow-xs"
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
                  ? "bg-[var(--rose-mid)] text-white shadow-xs"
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
        /* Vista Rápida Escaneable */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_6px_20px_rgba(217,77,134,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--rose-soft)]"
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
                        className="h-11 w-11 rounded-[12px] border border-[var(--border)] object-cover shadow-xs"
                      />
                    ) : (
                      <span className="grid h-11 w-11 place-items-center rounded-[12px] border border-[var(--border)] bg-[var(--background)] shadow-xs">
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
                            ? "text-[var(--rose-mid)]"
                            : "text-[var(--matcha-ink)]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "in-progress"
                              ? "bg-[var(--rose-mid)]"
                              : "bg-[var(--matcha-ink)]"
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
                <p className="mt-2 text-left text-[13.5px] leading-relaxed text-[var(--muted-text)]">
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
                  onClick={() => {
                    playDispenseRevealSound();
                    onDispenseProject(project);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-tint)] px-3.5 py-1.5 text-[12px] font-bold text-[var(--rose-mid)] transition-colors hover:bg-[var(--petal)]"
                >
                  <span>Ver ficha</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Compact Full-View Kawaii Vending Machine in Pure Rose-Mid & Matcha Palette (No Brown, No Feet) */
        <div className="mx-auto max-w-[660px]">
          <div className="relative">
            {/* Compact Peeking Orange Tabby Cat (winks + "¡Miau!" on dispense) */}
            <div className="relative z-[4] -mb-[14px] flex justify-center sm:-mb-[16px]">
              <PeekingTabbyCat mood={catMood} />
            </div>

            {/* Clean Rose-Mid + Matcha Cabinet Shell (fits comfortably in 1 viewport on both mobile & desktop) */}
            <div className="relative z-[2] rounded-[22px] border-[2.5px] border-[var(--rose-mid)] bg-[#FFE9F2] p-2.5 pb-3 shadow-[0_8px_0_#B5356B,0_20px_42px_rgba(217,77,134,0.16),inset_0_3px_0_rgba(255,253,249,0.85)] md:rounded-[24px] md:p-4 md:pb-4">
              {/* Compact Top Marquee Sign Plate */}
              <div className="mb-2 flex items-center justify-between rounded-[12px] border-[2px] border-[var(--rose-soft)] bg-[#FFFDF9] px-3 py-1 shadow-[0_2px_0_rgba(217,77,134,0.12)] md:mb-2.5 md:rounded-[13px] md:px-3.5 md:py-1.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--matcha-ink)]" />
                  <span className="text-[14.5px] font-extrabold tracking-[-0.03em] md:text-[16.5px]">
                    <span className="text-[var(--rose-mid)]">michi</span>
                    <span className="text-[var(--matcha-ink)]">stack</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[var(--matcha-mid)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--rose-soft)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--rose-mid)]" />
                </div>
              </div>

              {/* Main Machine Body: Left Glass Vitrine + Right Console */}
              <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.72fr_1fr] md:items-stretch md:gap-3">
                {/* LEFT: Clean Recessed Glass Vitrine */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-[14px] border-[2.5px] border-[var(--rose-soft)] bg-[#FFFDF9] p-2 pb-2 shadow-[inset_0_5px_12px_rgba(217,77,134,0.07)] md:rounded-[16px] md:p-3 md:pb-3">
                  {/* Soft top LED strip */}
                  <div
                    className="pointer-events-none absolute top-0 right-6 left-6 h-1 rounded-b-full bg-gradient-to-r from-transparent via-[#B5FFC3] to-transparent"
                    aria-hidden="true"
                  />

                  {/* Subtle glass reflection */}
                  <div
                    className="pointer-events-none absolute -top-10 left-8 h-[165%] w-[34px] rotate-[22deg] bg-[#FFF2F7]/50"
                    aria-hidden="true"
                  />

                  {/* Shelf A: Top 3 Projects */}
                  <div className="relative z-[2] pt-0.5">
                    <div className="grid grid-cols-3 gap-1.5 md:gap-2">
                      {topShelf.map((project) => (
                        <CapsuleSlot
                          key={project.number}
                          project={project}
                          isSelected={selected.number === project.number}
                          isDropping={droppingNumber === project.number}
                          springPulseKey={
                            selected.number === project.number ? springPulseKey : 0
                          }
                          onSelect={() => handleSelectProject(project)}
                          onDoubleClick={() => handleDispense(project)}
                        />
                      ))}
                    </div>
                    <ShelfRail codes={topShelf.map((p) => p.number)} />
                  </div>

                  {/* Shelf B: Bottom 2 Projects Centered */}
                  <div className="relative z-[2] mt-1.5 md:mt-2.5">
                    <div className="mx-auto grid max-w-[68%] grid-cols-2 gap-1.5 md:gap-2">
                      {bottomShelf.map((project) => (
                        <CapsuleSlot
                          key={project.number}
                          project={project}
                          isSelected={selected.number === project.number}
                          isDropping={droppingNumber === project.number}
                          springPulseKey={
                            selected.number === project.number ? springPulseKey : 0
                          }
                          onSelect={() => handleSelectProject(project)}
                          onDoubleClick={() => handleDispense(project)}
                        />
                      ))}
                    </div>
                    <ShelfRail codes={bottomShelf.map((p) => p.number)} centered />
                  </div>
                </div>

                {/* RIGHT: Compact Rose & Matcha Control Console (on mobile: only INSERT COIN + RETIRAR/SACAR) */}
                <div className="grid grid-cols-2 items-stretch gap-2 rounded-[14px] border-[2px] border-[var(--rose-soft)] bg-[#FFF8FB] p-2 shadow-[inset_0_2px_0_#FFFDF9] md:flex md:flex-col md:justify-between md:gap-2.5 md:rounded-[16px] md:p-3">
                  {/* Forest-Matcha Digital OLED Display (PC/tablet only) */}
                  <div className="hidden rounded-[11px] border-[2px] border-[var(--matcha-ink)] bg-[#1B3B27] px-3 py-2 shadow-[inset_0_3px_8px_rgba(0,0,0,0.35)] md:block">
                    <p className="font-mono-ui truncate text-[11.5px] font-medium text-[#B5FFC3]">
                      {dispenseStage === "coin"
                        ? "MONEDA INSERTADA ✓"
                        : dispenseStage === "dropping"
                          ? "ENTREGANDO..."
                          : coinInserted
                            ? "CRÉDITO: 1 FICHA ✓"
                            : `${selected.number} · ${selected.shortName.toUpperCase()}`}
                    </p>
                    <p className="font-mono-ui mt-0.5 truncate text-[9.5px] text-[#FFD6E7]">
                      {coinInserted
                        ? `${selected.shortName} · pulsa SACAR`
                        : selected.status === "in-progress"
                          ? `${selected.category} · En proceso`
                          : selected.category}
                    </p>
                  </div>

                  {/* Compact 5-Key Keypad (01–05) — PC/tablet only */}
                  <div
                    className="hidden grid-cols-3 gap-1.5 md:grid"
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
                          onClick={() => handleSelectProject(project)}
                          aria-label={`Elegir ${project.number}: ${project.name}`}
                          aria-pressed={isActive}
                          className={`font-mono-ui grid h-8 cursor-pointer place-items-center rounded-[9px] border-[2px] text-[11.5px] font-bold transition-all duration-150 ${
                            isActive
                              ? "-translate-y-0.5 border-[#A12C5D] bg-[var(--rose-mid)] text-white shadow-[0_2.5px_0_#8F2250]"
                              : "border-[#E9C1D2] bg-[#FFFDF9] text-[var(--rose-mid)] shadow-[0_2.5px_0_#E3B6C9] hover:-translate-y-0.5 hover:border-[var(--rose-mid)] hover:bg-[#FFF2F7]"
                          }`}
                        >
                          {project.number}
                        </button>
                      );
                    })}
                  </div>

                  {/* Fixed-Height Summary Area: Grid-stacks all summaries so the machine takes the exact height of the longest text and NEVER shifts between projects */}
                  <div className="hidden items-start md:grid">
                    {PROJECTS.map((proj) => {
                      const isCurrent = proj.number === selected.number;
                      return (
                        <p
                          key={proj.number}
                          aria-hidden={!isCurrent || undefined}
                          className={`col-start-1 row-start-1 text-left text-[11px] leading-[1.45] text-[var(--muted-text)] transition-opacity duration-150 ${
                            isCurrent
                              ? "opacity-100"
                              : "pointer-events-none invisible select-none opacity-0"
                          }`}
                        >
                          {proj.summary}
                        </p>
                      );
                    })}
                  </div>

                  {/* Clickable "INSERT COIN" Slot */}
                  <button
                    type="button"
                    onClick={handleInsertCoin}
                    disabled={isBusy || coinInserted}
                    aria-label={
                      coinInserted
                        ? "Ficha ya insertada, pulsa Sacar"
                        : "Insertar moneda para activar el botón Sacar"
                    }
                    className={`group relative flex w-full items-center justify-between rounded-[11px] border-[2px] px-2.5 py-1.5 text-left transition-all duration-150 ${
                      coinInserted
                        ? "cursor-default border-[var(--matcha-ink)] bg-[#EEF9F0]"
                        : "cursor-pointer border-[#E5B8CB] bg-[#FFFDF9] shadow-[0_2.5px_0_#DFB1C5] hover:-translate-y-0.5 hover:border-[var(--rose-mid)] hover:bg-[#FFF4F8] active:translate-y-[2px] active:shadow-none"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span
                        className={`font-mono-ui text-[9px] font-bold uppercase tracking-[0.13em] ${
                          coinInserted ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                        }`}
                      >
                        INSERT COIN
                      </span>
                      <span className="font-mono-ui text-[8.5px] text-[var(--muted-text)]">
                        {coinAnimating
                          ? "¡Clink! +1"
                          : coinInserted
                            ? "¡Ficha lista! ✓"
                            : "Toca para meter ficha"}
                      </span>
                    </div>

                    {/* Coin Slot Opening */}
                    <div
                      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-[2px] bg-[#FCEAF1] ${
                        coinInserted ? "border-[var(--matcha-ink)]" : "border-[var(--rose-soft)]"
                      }`}
                    >
                      <span
                        className={`h-4 w-1.5 rounded-full transition-colors duration-200 ${
                          coinAnimating || coinInserted
                            ? "bg-[var(--matcha-ink)] shadow-[0_0_8px_#73BA82]"
                            : "bg-[var(--rose-mid)]"
                        }`}
                        aria-hidden="true"
                      />

                      {coinAnimating && (
                        <span
                          className="animate-coin-drop pointer-events-none absolute -top-2 left-1/2 z-10 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-[#b77411] bg-gradient-to-br from-[#fff0a6] via-[#ffd15c] to-[#f1a529] shadow-[0_3px_10px_rgba(183,116,17,0.45)]"
                          aria-hidden="true"
                        >
                          <PawPrintIcon className="h-3 w-3 text-[#8a4d06]" />
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Primary Action Button: RETIRAR (rose-mid) -> SACAR (matcha-ink) */}
                  <button
                    type="button"
                    onClick={() => handleDispense()}
                    disabled={isBusy}
                    className={`font-mono-ui flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[11px] border-[2px] text-[11.5px] font-bold tracking-[0.08em] text-white transition-all duration-150 hover:translate-y-[1px] active:translate-y-[3px] active:shadow-none disabled:cursor-wait disabled:opacity-90 md:h-[40px] md:min-h-0 md:gap-2 ${
                      coinInserted
                        ? "border-[#255431] bg-[var(--matcha-ink)] shadow-[0_3.5px_0_#255431] hover:bg-[#31683e]"
                        : "border-[#A12C5D] bg-[var(--rose-mid)] shadow-[0_3.5px_0_#8F2250] hover:bg-[#C53D75]"
                    }`}
                  >
                    <PawPrintIcon className="h-3.5 w-3.5 text-[#FFFDF9]" />
                    <span>
                      {dispenseStage === "coin"
                        ? "METIENDO FICHA..."
                        : dispenseStage === "dropping"
                          ? "LIBERANDO..."
                          : coinInserted
                            ? "SACAR"
                            : "RETIRAR"}
                    </span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Compact Lower Delivery Bay (Deep Rose Chute + Soft Matcha Vent Grille) */}
              <div className="mt-2 grid grid-cols-1 gap-2.5 md:mt-3 sm:grid-cols-[1.72fr_1fr] sm:items-center">
                <div className="flex h-[34px] items-center justify-center rounded-[12px] border-[2px] border-[#8F2250] bg-[#9E2A5B] px-4 shadow-[inset_0_5px_10px_rgba(88,16,46,0.4)] md:h-[42px]">
                  <div
                    className={`flex h-[19px] w-[72%] items-center justify-center rounded-b-[8px] border border-[#FFD6E7]/70 bg-[#FCE1EC] shadow-xs transition-transform duration-300 ${
                      droppingNumber ? "animate-flap-swing" : ""
                    }`}
                  >
                    <span className="font-mono-ui text-[8.5px] font-bold tracking-[0.2em] text-[#9E2A5B]">
                      PUSH
                    </span>
                  </div>
                </div>

                <div
                  className="hidden items-center justify-between rounded-[12px] border-[2px] border-[var(--rose-soft)]/70 bg-[#FFF5F9] px-3.5 py-2.5 sm:flex"
                  aria-hidden="true"
                >
                  <div className="flex flex-1 flex-col gap-1 pr-3">
                    <span className="h-1 w-full rounded-full bg-[var(--rose-soft)]/65" />
                    <span className="h-1 w-full rounded-full bg-[var(--rose-soft)]/65" />
                    <span className="h-1 w-4/5 rounded-full bg-[var(--matcha-mid)]/65" />
                  </div>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--matcha-ink)] shadow-[0_0_6px_rgba(59,122,74,0.5)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dispensed Collection Row */}
      {dispensed.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--muted-text)]">
              Explorados recientemente
            </span>
            {dispensed.map((project) => (
              <button
                key={project.number}
                type="button"
                onClick={() => {
                  playDispenseRevealSound();
                  onDispenseProject(project);
                }}
                className="animate-collected-pop inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pr-3 pl-1 text-[12px] font-semibold text-[var(--plum)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--rose-soft)] hover:bg-[var(--surface-tint)]"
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
                  <i className="font-mono-ui grid h-6 w-6 place-items-center rounded-full bg-[var(--petal)] text-[10px] font-bold not-italic text-[var(--plum)]">
                    {project.mark}
                  </i>
                )}
                <span>{project.shortName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--rose-mid)]" aria-hidden="true" />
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
  springPulseKey,
  onSelect,
  onDoubleClick,
}: {
  project: ProjectItem;
  isSelected: boolean;
  isDropping: boolean;
  springPulseKey: number;
  onSelect: () => void;
  onDoubleClick: () => void;
}) {
  const isCompleted = project.status === "completed";
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        data-vending-shortcut="true"
        onClick={onSelect}
        onDoubleClick={onDoubleClick}
        aria-label={`Seleccionar ${project.number}: ${project.name}`}
        aria-pressed={isSelected}
        className={`group relative flex h-[86px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[11px] border-[2px] bg-[#FFFDF9] p-1 pt-1.5 text-[var(--plum)] transition-all duration-200 md:h-[116px] md:rounded-[12px] md:p-2 md:pt-2.5 ${
          isDropping ? "animate-capsule-drop" : ""
        } ${
          isSelected
            ? "-translate-y-0.5 border-[var(--rose-mid)] bg-[#FFF8FB] ring-2 ring-[var(--rose-soft)]/55 shadow-[0_5px_12px_rgba(217,77,134,0.16)]"
            : "border-[#EEDAE2] shadow-[0_2px_6px_rgba(217,77,134,0.06)] hover:-translate-y-0.5 hover:border-[var(--rose-soft)]"
        }`}
      >
        <span
          className={`absolute top-0 right-0 left-0 h-[3.5px] ${
            isCompleted ? "bg-[var(--matcha-mid)]" : "bg-[var(--rose-soft)]"
          }`}
          aria-hidden="true"
        />

        <div className="relative z-[1] flex w-full items-center justify-between gap-1">
          <span
            className={`font-mono-ui rounded px-1.5 py-0.5 text-[8.5px] font-bold ${
              isCompleted
                ? "bg-[#EEF9F0] text-[var(--matcha-ink)]"
                : "bg-[#FFF0F6] text-[var(--rose-mid)]"
            }`}
          >
            {project.number}
          </span>
          {!isCompleted && (
            <span className="font-mono-ui rounded bg-[#FFF0F6] px-1 py-0.5 text-[7px] font-semibold text-[var(--rose-mid)]">
              En proceso
            </span>
          )}
        </div>

        {project.iconImage ? (
          <span className="relative z-[1] h-[34px] w-[34px] overflow-hidden rounded-[9px] border border-[#EEDCE3] shadow-[0_2px_6px_rgba(217,77,134,0.08)] transition-transform duration-200 group-hover:scale-105 md:h-[48px] md:w-[48px] md:rounded-[12px]">
            <Image
              src={project.iconImage}
              alt={`Ícono de ${project.name}`}
              width={48}
              height={48}
              className="h-full w-full object-cover"
            />
          </span>
        ) : (
          <span className="relative z-[1] grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-[#EEDCE3] bg-[#FFFAF7] transition-transform duration-200 group-hover:scale-105 md:h-[44px] md:w-[44px] md:rounded-[12px]">
            <ProjectMiniArt
              type={project.visualType}
              accentColor={project.accentColor}
              className="h-6 w-6 md:h-7 md:w-7"
            />
          </span>
        )}

        <span className="relative z-[1] line-clamp-1 text-center text-[10px] font-bold leading-tight text-[var(--plum)] sm:text-[10.5px]">
          {project.shortName}
        </span>
      </button>

      <div
        key={springPulseKey}
        className={`mt-0.5 ${springPulseKey > 0 ? "animate-coil-wiggle" : ""}`}
      >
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
      className={`mt-0.5 flex items-center rounded-[9px] border-[1.5px] border-[var(--rose-soft)] bg-gradient-to-b from-[#FFFDF9] to-[#FBEAF1] px-3 py-0.5 shadow-[0_2px_0_rgba(217,77,134,0.14)] ${
        centered ? "justify-center gap-20 sm:gap-24" : "justify-around"
      }`}
      aria-hidden="true"
    >
      {codes.map((code) => (
        <span
          key={code}
          className="font-mono-ui rounded bg-[var(--matcha-ink)] px-2 py-0.5 text-[8px] font-bold tracking-[0.08em] text-white"
        >
          {code}
        </span>
      ))}
    </div>
  );
}
