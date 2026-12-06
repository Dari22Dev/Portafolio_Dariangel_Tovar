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
import {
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

  const catMood: CatMood = isBusy || coinAnimating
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

  /** Runs the spring + chute drop + modal reveal for the selected project */
  const runDropSequence = useCallback(
    (target: ProjectItem) => {
      setDispenseStage("dropping");
      setDroppingNumber(target.number);
      setSpringPulseKey((prev) => prev + 1);
      playSpringSound();

      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
      dispenseTimerRef.current = window.setTimeout(() => {
        setDroppingNumber(null);
        setDispenseStage("idle");
        playDispenseRevealSound();
        onDispenseProject(target);
        dispenseTimerRef.current = null;
      }, 440);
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
        // Coin was already manually inserted -> jump straight to dispensing capsule!
        setCoinInserted(false);
        runDropSequence(target);
        return;
      }

      // Direct "RETIRAR" or capsule double-click -> auto insert coin animation, then drop
      setCoinInserted(false);
      setDispenseStage("coin");
      playCoinInsertSound();
      triggerCoinDropVisual();

      if (coinTimerRef.current !== null) window.clearTimeout(coinTimerRef.current);
      coinTimerRef.current = window.setTimeout(() => {
        coinTimerRef.current = null;
        runDropSequence(target);
      }, 480);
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
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="machine-title"
    >
      {/* Section Heading + View Mode Switch */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--rose-mid)]">
            04 · portafolio interactivo
          </p>
          <h2
            id="machine-title"
            className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--matcha-ink)] sm:text-[36px]"
          >
            La máquina de proyectos
          </h2>
          <p className="mt-1.5 max-w-[540px] text-justify text-[14.5px] leading-relaxed text-[var(--muted-text)]">
            Elige un proyecto, toca Insert Coin para meter la ficha y pulsa Sacar — o haz clic directo en Retirar (o doble clic en la cápsula).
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
              className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_6px_20px_rgba(45,27,34,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--rose-soft)]"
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
        /* Storybook Kawaii Japanese Vending Machine with Warm #4A2B29 Outlines & Matte Harmony */
        <div className="mx-auto max-w-[740px] pt-2">
          <div className="relative">
            {/* Super Cute Peeking Orange Tabby Cat nestled cleanly on top rim */}
            <div className="relative z-[4] -mb-[18px] flex justify-center sm:-mb-[22px]">
              <PeekingTabbyCat mood={catMood} />
            </div>

            {/* Structured Illustrated Vending Machine Cabinet */}
            <div className="relative z-[2] rounded-[28px] border-[3px] border-[#4A2B29] bg-[#FBDCE6] p-3.5 pb-5 shadow-[0_10px_0_#4A2B29,0_24px_48px_rgba(74,43,41,0.16),inset_0_3px_0_rgba(255,253,249,0.78)] sm:p-5 sm:pb-6">
              {/* Top Marquee Sign Plate */}
              <div className="mb-3.5 flex items-center justify-between rounded-[15px] border-[2.5px] border-[#4A2B29] bg-[#FFFDF9] px-4 py-2 shadow-[0_3px_0_rgba(74,43,41,0.12)]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#4A2B29] bg-[#73ba82]" />
                  <span className="text-[16px] font-extrabold tracking-[-0.03em] sm:text-[18px]">
                    <span className="text-[var(--rose-mid)]">michi</span>
                    <span className="text-[var(--matcha-ink)]">stack</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#4A2B29] bg-[#92E1A1]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-[#4A2B29] bg-[#F5A65B]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-[#4A2B29] bg-[var(--rose-mid)]" />
                </div>
              </div>

              {/* Main Machine Body: Left Glass Vitrine + Right Coin/Keypad Console */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.72fr_1fr] md:items-stretch">
                {/* LEFT: Clean Recessed Glass Display Vitrine (Matte Cream Cards, No Loud Gradients) */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border-[3px] border-[#4A2B29] bg-[#FFFDF9] p-3.5 pb-4 shadow-[inset_0_6px_14px_rgba(74,43,41,0.08)] sm:p-4">
                  {/* Soft ceiling light strip */}
                  <div
                    className="pointer-events-none absolute top-0 right-6 left-6 h-1.5 rounded-b-full bg-gradient-to-r from-transparent via-[#FFE8B8] to-transparent"
                    aria-hidden="true"
                  />

                  {/* Subtle clean glass reflection */}
                  <div
                    className="pointer-events-none absolute -top-10 left-9 h-[165%] w-[38px] rotate-[22deg] bg-[#FFF6EB]/55"
                    aria-hidden="true"
                  />

                  {/* Shelf A: Top 3 Projects */}
                  <div className="relative z-[2] pt-1">
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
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
                  <div className="relative z-[2] mt-4">
                    <div className="mx-auto grid max-w-[68%] grid-cols-2 gap-2.5 sm:gap-3">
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

                {/* RIGHT: Structured Control Console + Clickable Insert Coin Module */}
                <div className="flex flex-col justify-between gap-3 rounded-[18px] border-[2.5px] border-[#4A2B29] bg-[#FFF6EB] p-3.5 shadow-[inset_0_2px_0_#FFFDF9] sm:p-4">
                  {/* Recessed OLED Digital Display */}
                  <div className="led-screen rounded-[12px] border-[2px] border-[#4A2B29] px-3.5 py-2.5 shadow-[inset_0_3px_8px_rgba(0,0,0,0.45)]">
                    <p className="font-mono-ui truncate text-[12px] font-medium text-[#b5ffc3]">
                      {dispenseStage === "coin"
                        ? "MONEDA INSERTADA ✓"
                        : dispenseStage === "dropping"
                          ? "ENTREGANDO CÁPSULA..."
                          : coinInserted
                            ? "CRÉDITO: 1 FICHA ✓"
                            : `${selected.number} · ${selected.shortName.toUpperCase()}`}
                    </p>
                    <p className="font-mono-ui mt-0.5 truncate text-[10px] text-[#ffe4a8]/90">
                      {coinInserted
                        ? `${selected.shortName} listo · pulsa SACAR`
                        : selected.status === "in-progress"
                          ? `${selected.category} · En proceso`
                          : selected.category}
                    </p>
                  </div>

                  {/* Crisp Mechanical 5-Key Keypad (01–05) */}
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
                          onClick={() => handleSelectProject(project)}
                          aria-label={`Elegir ${project.number}: ${project.name}`}
                          aria-pressed={isActive}
                          className={`font-mono-ui grid h-9 cursor-pointer place-items-center rounded-[10px] border-[2px] border-[#4A2B29] text-[12px] font-bold transition-all duration-150 ${
                            isActive
                              ? "-translate-y-0.5 bg-[var(--rose-mid)] text-white shadow-[0_3px_0_#4A2B29]"
                              : "bg-[#FFFDF9] text-[#4A2B29] shadow-[0_3px_0_#d8b8c4] hover:-translate-y-0.5 hover:bg-[#fff2f7]"
                          }`}
                        >
                          {project.number}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Project Brief Preview */}
                  <p className="hidden line-clamp-3 text-justify text-[11.5px] leading-relaxed text-[#5c3c45] md:block">
                    {selected.summary}
                  </p>

                  {/* Interactive Clickable "INSERT COIN" Slot */}
                  <button
                    type="button"
                    onClick={handleInsertCoin}
                    disabled={isBusy || coinInserted}
                    aria-label={
                      coinInserted
                        ? "Ficha ya insertada, pulsa Sacar"
                        : "Insertar moneda para activar el botón Sacar"
                    }
                    className={`group relative flex w-full items-center justify-between rounded-[12px] border-[2px] border-[#4A2B29] px-3 py-2 text-left transition-all duration-150 ${
                      coinInserted
                        ? "cursor-default bg-[#eef9f0] shadow-[inset_0_1px_3px_rgba(59,122,74,0.18)]"
                        : "cursor-pointer bg-[#FFFDF9] shadow-[0_3px_0_#d8b8c4] hover:-translate-y-0.5 hover:bg-[#fff4f8] active:translate-y-[2px] active:shadow-none"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span
                        className={`font-mono-ui text-[9.5px] font-bold uppercase tracking-[0.14em] ${
                          coinInserted ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                        }`}
                      >
                        INSERT COIN
                      </span>
                      <span className="font-mono-ui text-[9px] text-[#5c3c45]">
                        {coinAnimating
                          ? "¡Clink! +1"
                          : coinInserted
                            ? "¡Ficha lista! ✓"
                            : "Toca para meter ficha"}
                      </span>
                    </div>

                    {/* Metallic Dark Coin Slot Opening */}
                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[2px] border-[#4A2B29] bg-[#F5E4EC] shadow-[inset_0_2px_4px_rgba(74,43,41,0.15)]">
                      <span
                        className={`h-5 w-1.5 rounded-full transition-colors duration-200 ${
                          coinAnimating || coinInserted
                            ? "bg-[#3B212C] shadow-[0_0_8px_#ffd15c]"
                            : "bg-[#3B212C]"
                        }`}
                        aria-hidden="true"
                      />

                      {/* Animated Golden Cat-Paw Coin dropping into slot */}
                      {coinAnimating && (
                        <span
                          className="animate-coin-drop pointer-events-none absolute -top-2 left-1/2 z-10 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border-2 border-[#b77411] bg-gradient-to-br from-[#fff0a6] via-[#ffd15c] to-[#f1a529] shadow-[0_3px_10px_rgba(183,116,17,0.45)]"
                          aria-hidden="true"
                        >
                          <PawPrintIcon className="h-3.5 w-3.5 text-[#8a4d06]" />
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Primary Action Button: Switches cleanly from RETIRAR -> SACAR once coin is inserted */}
                  <button
                    type="button"
                    onClick={() => handleDispense()}
                    disabled={isBusy}
                    className={`font-mono-ui flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[13px] border-[2px] border-[#4A2B29] text-[12px] font-bold tracking-[0.08em] text-white shadow-[0_4px_0_#4A2B29] transition-all duration-150 hover:translate-y-[1px] active:translate-y-[3px] active:shadow-none disabled:cursor-wait disabled:opacity-90 ${
                      coinInserted
                        ? "bg-[var(--matcha-ink)] hover:bg-[#31683e]"
                        : "bg-[var(--rose-mid)] hover:bg-[#c53d75]"
                    }`}
                  >
                    <PawPrintIcon className="h-4 w-4 text-[#fff6fa]" />
                    <span>
                      {dispenseStage === "coin"
                        ? "METIENDO FICHA..."
                        : dispenseStage === "dropping"
                          ? "LIBERANDO..."
                          : coinInserted
                            ? "SACAR"
                            : "RETIRAR"}
                    </span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Lower Vending Machine Bay: Left Pickup Chute + Right Side Vent Louvers */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.72fr_1fr] sm:items-center">
                {/* Authentic Recessed Pickup Chute */}
                <div className="flex h-[52px] items-center justify-center rounded-[14px] border-[3px] border-[#4A2B29] bg-[#3B212C] px-4 shadow-[inset_0_6px_12px_rgba(0,0,0,0.42)]">
                  <div
                    className={`flex h-[22px] w-[72%] items-center justify-center rounded-b-[9px] border-2 border-[#4A2B29] bg-[#F5D2DF]/90 shadow-xs transition-transform duration-300 ${
                      droppingNumber ? "animate-flap-swing" : ""
                    }`}
                  >
                    <span className="font-mono-ui text-[9px] font-bold tracking-[0.2em] text-[#4A2B29]">
                      PUSH
                    </span>
                  </div>
                </div>

                {/* Classic Vending Ventilation Louvers + Power LED */}
                <div
                  className="hidden items-center justify-between rounded-[14px] border-[2px] border-[#4A2B29]/25 bg-[#F5CEDB]/55 px-4 py-3 sm:flex"
                  aria-hidden="true"
                >
                  <div className="flex flex-1 flex-col gap-1.5 pr-4">
                    <span className="h-1.5 w-full rounded-full bg-[#4A2B29]/25" />
                    <span className="h-1.5 w-full rounded-full bg-[#4A2B29]/25" />
                    <span className="h-1.5 w-4/5 rounded-full bg-[#4A2B29]/25" />
                  </div>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#4A2B29] bg-[#73ba82]" />
                </div>
              </div>
            </div>

            {/* Cute Cat-Paw Feet Anchoring the Machine */}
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
        className={`group relative flex h-[132px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[13px] border-[2px] bg-[#FFFDF9] p-2 pt-2.5 text-[var(--plum)] transition-all duration-200 sm:h-[144px] sm:p-2.5 sm:pt-3 ${
          isDropping ? "animate-capsule-drop" : ""
        } ${
          isSelected
            ? "-translate-y-1 border-[var(--rose-mid)] bg-[#fff9fb] ring-2 ring-[#f48fb6]/55 shadow-[0_6px_14px_rgba(217,77,134,0.16)]"
            : "border-[#e6d3da] shadow-[0_3px_8px_rgba(74,43,41,0.06)] hover:-translate-y-0.5 hover:border-[#cfaeba]"
        }`}
      >
        {/* Clean matte top color strip (no loud background gradient) */}
        <span
          className={`absolute top-0 right-0 left-0 h-[4px] ${
            isCompleted ? "bg-[var(--matcha-mid)]" : "bg-[var(--rose-soft)]"
          }`}
          aria-hidden="true"
        />

        <div className="relative z-[1] flex w-full items-center justify-between gap-1">
          <span className="font-mono-ui rounded bg-[#f7edf1] px-1.5 py-0.5 text-[9px] font-bold text-[#4A2B29]">
            {project.number}
          </span>
          {!isCompleted && (
            <span className="font-mono-ui rounded bg-[#fff0f6] px-1.5 py-0.5 text-[7.5px] font-semibold text-[var(--rose-mid)]">
              En proceso
            </span>
          )}
        </div>

        {project.iconImage ? (
          <span className="relative z-[1] h-[54px] w-[54px] overflow-hidden rounded-[14px] border border-[#e9d9df] shadow-[0_3px_8px_rgba(74,43,41,0.08)] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={project.iconImage}
              alt={`Ícono de ${project.name}`}
              width={54}
              height={54}
              className="h-full w-full object-cover"
            />
          </span>
        ) : (
          <span className="relative z-[1] grid h-[52px] w-[52px] place-items-center rounded-[14px] border border-[#e9d9df] bg-[#fffaf7] shadow-[0_3px_8px_rgba(74,43,41,0.06)] transition-transform duration-200 group-hover:scale-105">
            <ProjectMiniArt
              type={project.visualType}
              accentColor={project.accentColor}
              className="h-8 w-8"
            />
          </span>
        )}

        <span className="relative z-[1] line-clamp-2 text-center text-[10.5px] font-bold leading-tight text-[#4A2B29] sm:text-[11px]">
          {project.shortName}
        </span>
      </button>

      <div
        key={springPulseKey}
        className={`mt-1 ${springPulseKey > 0 ? "animate-coil-wiggle" : ""}`}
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
      className={`mt-1 flex items-center rounded-[10px] border-[2px] border-[#4A2B29] bg-gradient-to-b from-[#FFFDF9] to-[#F3E2E8] px-3 py-1 shadow-[0_2px_0_rgba(74,43,41,0.16)] ${
        centered ? "justify-center gap-20 sm:gap-28" : "justify-around"
      }`}
      aria-hidden="true"
    >
      {codes.map((code) => (
        <span
          key={code}
          className="font-mono-ui rounded bg-[#4A2B29] px-2 py-0.5 text-[8.5px] font-bold tracking-[0.08em] text-[#FFFDF9]"
        >
          {code}
        </span>
      ))}
    </div>
  );
}
