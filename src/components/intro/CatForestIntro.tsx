"use client";

import { FastForward, Volume2, VolumeX } from "lucide-react";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { FollowRingButton } from "./FollowRingButton";
import { ForestScene25D } from "./ForestScene25D";
import { IntroSoundscape } from "./introAudio";
import { type CatIntroPose, KawaiiFullBodyCat } from "./KawaiiFullBodyCat";

type IntroPhase = "encounter" | "invite" | "walking" | "opening" | "dissolving";

interface CatForestIntroProps {
  onComplete: () => void;
}

function easeWalkProgress(t: number): number {
  // Smooth start that maintains steady forward momentum all the way into the doorway
  const sine = -(Math.cos(Math.PI * t) - 1) / 2;
  return t * 0.72 + sine * 0.28;
}

export function CatForestIntro({ onComplete }: CatForestIntroProps) {
  const [phase, setPhase] = useState<IntroPhase>("encounter");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundPlaying, setSoundPlaying] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<IntroPhase>("encounter");
  const walkStartRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const audioRef = useRef<IntroSoundscape | null>(null);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Initialize relaxing ambient Web Audio soundscape + auto-unlock on first user gesture
  useEffect(() => {
    const sound = new IntroSoundscape((running) => {
      setSoundPlaying(running);
    });
    audioRef.current = sound;

    const tryStartAudio = () => {
      if (!sound.isEnabled() || sound.isRunning()) return;
      void sound.start();
    };

    // Attempt immediate autoplay right on load
    tryStartAudio();

    // Seamlessly unlock on the very first tap/click/key anywhere in the window if browser deferred autoplay
    const unlockEvents: (keyof WindowEventMap)[] = [
      "pointerdown",
      "pointerup",
      "click",
      "touchstart",
      "keydown",
    ];
    for (const evt of unlockEvents) {
      window.addEventListener(evt, tryStartAudio, { capture: true, passive: true });
    }

    return () => {
      for (const evt of unlockEvents) {
        window.removeEventListener(evt, tryStartAudio, { capture: true });
      }
      sound.fadeOutAndDispose(320);
      audioRef.current = null;
    };
  }, []);

  const handleToggleSound = useCallback(async () => {
    const sound = audioRef.current;
    if (!sound) return;

    // If enabled on load but browser suspended autoplay, clicking the sound button starts it!
    if (soundEnabled && !sound.isRunning()) {
      const started = await sound.start();
      setSoundPlaying(started);
      return;
    }

    const next = !soundEnabled;
    setSoundEnabled(next);
    const running = await sound.setEnabled(next);
    setSoundPlaying(running);
  }, [soundEnabled]);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Lock body scroll cleanly while intro overlay is mounted
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => clearScheduledTimers, [clearScheduledTimers]);

  const finishIntro = useCallback(() => {
    clearScheduledTimers();
    audioRef.current?.fadeOutAndDispose(620);
    setPhase("dissolving");
    const id = window.setTimeout(() => {
      onComplete();
    }, 640);
    timersRef.current.push(id);
  }, [clearScheduledTimers, onComplete]);

  // Scene 1 beat: Encounter (curious look) -> Invite (turn back + speech bubble + "Seguir")
  useEffect(() => {
    if (phase !== "encounter") return;
    const delay = reducedMotion ? 600 : 1600;
    const id = window.setTimeout(() => {
      setPhase("invite");
    }, delay);
    timersRef.current.push(id);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion]);

  // Escape key shortcut for accessibility
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        finishIntro();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishIntro]);

  // Trigger Scene 2 (Walk) -> Scene 3 (Symmetrical Double-Door Opening & Seamless Glide-Through)
  const handleStartWalk = useCallback(() => {
    if (phaseRef.current !== "invite") return;
    walkStartRef.current = performance.now();
    setPhase("walking");

    const walkDurationMs = reducedMotion ? 1050 : 2850;
    const openDurationMs = reducedMotion ? 520 : 1120;

    if (audioRef.current?.isEnabled()) {
      audioRef.current.playFollowSparkle();
      audioRef.current.startFootsteps(walkDurationMs);
      setSoundPlaying(true);
    }

    const toOpenId = window.setTimeout(() => {
      setPhase("opening");
      audioRef.current?.playDoorOpenChord();
      const toDissolveId = window.setTimeout(() => {
        finishIntro();
      }, openDurationMs);
      timersRef.current.push(toDissolveId);
    }, walkDurationMs);

    timersRef.current.push(toOpenId);
  }, [finishIntro, reducedMotion]);

  // 60 FPS GPU-accelerated Parallax (Desktop mouse + Mobile gyroscope/ambient) & Walk Head-Bobbing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (reducedMotion || e.gamma == null || e.beta == null) return;
      targetPx = Math.max(-1, Math.min(1, e.gamma / 28));
      targetPy = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });

    const walkDurationMs = reducedMotion ? 1050 : 2850;

    const tick = (now: number) => {
      const ambientX = reducedMotion ? 0 : Math.sin(now * 0.00055) * 0.12;
      const ambientY = reducedMotion ? 0 : Math.cos(now * 0.00042) * 0.08;

      curPx += (targetPx + ambientX - curPx) * 0.06;
      curPy += (targetPy + ambientY - curPy) * 0.06;

      el.style.setProperty("--px", curPx.toFixed(4));
      el.style.setProperty("--py", curPy.toFixed(4));

      const p = phaseRef.current;
      if (p === "walking" && walkStartRef.current !== null) {
        const rawT = Math.min(1, (now - walkStartRef.current) / walkDurationMs);
        const eased = easeWalkProgress(rawT);
        const nearOpacity = Math.max(0, Math.min(1, 1 - Math.max(0, (eased - 0.62) * 2.4)));
        const fgOpacity = Math.max(0, Math.min(1, 1 - Math.max(0, (eased - 0.42) * 2.1)));
        // Doorway remains hidden in the misty clearing at start, then emerges smoothly along the walk
        const doorOpacity = Math.max(0, Math.min(1, (eased - 0.14) / 0.52));

        el.style.setProperty("--walk", eased.toFixed(4));
        el.style.setProperty("--near-opacity", nearOpacity.toFixed(3));
        el.style.setProperty("--fg-opacity", fgOpacity.toFixed(3));
        el.style.setProperty("--door-opacity", doorOpacity.toFixed(3));

        if (!reducedMotion) {
          const stepPhase = rawT * Math.PI * 14;
          const envelope = Math.sin(rawT * Math.PI);
          const bobY = Math.abs(Math.sin(stepPhase)) * -9.5 * envelope;
          const bobX = Math.sin(stepPhase * 0.5) * 5 * envelope;
          const bobR = Math.sin(stepPhase * 0.5) * 0.5 * envelope;
          el.style.setProperty("--bob-x", `${bobX.toFixed(2)}px`);
          el.style.setProperty("--bob-y", `${bobY.toFixed(2)}px`);
          el.style.setProperty("--bob-r", `${bobR.toFixed(3)}deg`);
        }
      } else if (p === "opening" || p === "dissolving") {
        el.style.setProperty("--walk", "1");
        el.style.setProperty("--near-opacity", "0");
        el.style.setProperty("--fg-opacity", "0");
        el.style.setProperty("--door-opacity", "1");
        el.style.setProperty("--bob-x", "0px");
        el.style.setProperty("--bob-y", "0px");
        el.style.setProperty("--bob-r", "0deg");
      } else {
        el.style.setProperty("--walk", "0");
        el.style.setProperty("--near-opacity", "1");
        el.style.setProperty("--fg-opacity", "1");
        el.style.setProperty("--door-opacity", "0");
        el.style.setProperty("--bob-x", "0px");
        el.style.setProperty("--bob-y", "0px");
        el.style.setProperty("--bob-r", "0deg");
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
    };
  }, [reducedMotion]);

  const catPose: CatIntroPose =
    phase === "encounter"
      ? "front"
      : phase === "invite"
        ? "lookback"
        : phase === "walking"
          ? "walk-back"
          : "push-door";

  const isDoorOpen = phase === "opening" || phase === "dissolving";

  return (
    <div
      ref={stageRef}
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida interactiva al portafolio de Dariangel Tovar"
      className={`fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#FFFDF9] transition-opacity duration-[640ms] ease-out ${
        phase === "dissolving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={
        {
          "--px": 0,
          "--py": 0,
          "--walk": 0,
          "--near-opacity": 1,
          "--fg-opacity": 1,
          "--door-opacity": 0,
          "--bob-x": "0px",
          "--bob-y": "0px",
          "--bob-r": "0deg",
        } as CSSProperties
      }
    >
      {/* 2.5D Pine Forest + Grounded Storybook Double-Door Stage */}
      <ForestScene25D doorOpen={isDoorOpen} zoomingThrough={isDoorOpen} />

      {/* Top-Right Controls: Ambient Sound Toggle + Discreet "Saltar intro" */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2 sm:top-6 sm:right-6">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundEnabled ? "Silenciar sonido ambiente" : "Activar sonido ambiente"}
          title={soundEnabled ? "Silenciar sonido" : "Activar sonido relajante"}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#84B587]/80 bg-[#FFFDF9]/90 px-3 py-1.5 text-[12px] font-semibold text-[#244A36] shadow-[0_6px_18px_rgba(27,56,41,0.16)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#4A7C59] hover:bg-[#FFFDF9] sm:px-3.5 sm:py-2"
        >
          {soundEnabled ? (
            <Volume2
              className={`h-3.5 w-3.5 ${soundPlaying ? "text-[#4A7C59]" : "text-[#4A2B29]/75"}`}
              aria-hidden="true"
            />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#4A2B29]/60" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {!soundEnabled
              ? "Silencio"
              : soundPlaying
                ? "Sonido"
                : "Activar sonido"}
          </span>
        </button>

        <button
          type="button"
          onClick={finishIntro}
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F699A8]/80 bg-[#FFFDF9]/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#4A2B29] shadow-[0_6px_18px_rgba(27,56,41,0.16)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#9B1B56] hover:bg-[#FFFDF9] hover:text-[#9B1B56] sm:px-4 sm:py-2 sm:text-[12.5px]"
        >
          <span>Saltar intro</span>
          <FastForward
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Center Character Layer: Full-Body Custom-Illustrated Orange Tabby Cat */}
      <div
        className="pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center justify-end"
        style={{
          bottom:
            phase === "walking" || isDoorOpen
              ? "calc(23dvh + var(--walk, 0) * 12dvh)"
              : "23dvh",
          transformOrigin: "bottom center",
          transform: isDoorOpen
            ? "translate3d(calc(var(--px, 0) * -8px), 0px, 0) scale(0.74)"
            : phase === "walking"
              ? "translate3d(calc(var(--px, 0) * -14px + var(--bob-x, 0px) * 0.35), calc(var(--py, 0) * -6px), 0) scale(calc(0.96 - var(--walk, 0) * 0.22))"
              : "translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * -8px), 0)",
          opacity: isDoorOpen ? 0 : 1,
          transition: isDoorOpen
            ? "transform 0.55s ease-out, opacity 0.48s ease-out 0.12s"
            : "none",
        }}
      >
        {/* Subtle Invitation Speech Bubble */}
        {phase === "invite" && (
          <div className="intro-bubble-pop relative mb-2 max-w-[260px] rounded-[18px] border-2 border-[#4A2B29] bg-[#FFFDF9]/95 px-4 py-2 text-center shadow-[0_10px_24px_rgba(27,56,41,0.18)] backdrop-blur-sm sm:mb-2.5 sm:max-w-[300px] sm:px-5 sm:py-2.5">
            <p className="text-[13.5px] font-semibold leading-snug text-[#4A2B29] sm:text-[14.5px]">
              ¡Hola! Ven, sígueme...
            </p>
            <span
              className="absolute -bottom-[8px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#4A2B29] bg-[#FFFDF9]"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Real Transparent Illustrated Sprite Cat */}
        <KawaiiFullBodyCat
          pose={catPose}
          curious={phase === "encounter"}
          className="h-[184px] w-[184px] sm:h-[224px] sm:w-[224px] md:h-[244px] md:w-[244px]"
        />
      </div>

      {/* Interactive HUD Layer: High-Visibility "Seguir" Button */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[6dvh] z-30 flex justify-center px-4 sm:bottom-[7.5dvh]"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -5px), 0)",
        }}
      >
        <FollowRingButton
          visible={phase === "invite"}
          onFollow={handleStartWalk}
        />
      </div>

      {/* Clean Seamless Cream Portal Light matching exact portfolio background (#FFFDF9) */}
      <div
        className={`pointer-events-none absolute inset-0 z-[25] bg-[radial-gradient(circle_at_50%_47%,#FFFDF9_0%,#FFFDF9_55%,#FFF6EB_100%)] transition-opacity duration-[780ms] ease-in-out ${
          isDoorOpen ? "opacity-100 delay-[340ms]" : "opacity-0 delay-0"
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
