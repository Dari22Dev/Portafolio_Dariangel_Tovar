"use client";

import { useEffect, useState } from "react";

export type CatIntroPose = "front" | "lookback" | "walk-back" | "push-door";

interface KawaiiFullBodyCatProps {
  pose: CatIntroPose;
  curious?: boolean;
  className?: string;
}

/**
 * Full-body animated kawaii orange tabby cat built from custom-illustrated transparent PNG sprites
 * matching the exact art style, proportions, and warm #4A2B29 outlines of the portfolio mascot.
 * All 4 sprite frames remain pre-mounted for zero-flicker transitions and smooth 60 FPS walk cycles.
 */
export function KawaiiFullBodyCat({
  pose,
  curious = false,
  className = "h-[188px] w-[188px] sm:h-[224px] sm:w-[224px]",
}: KawaiiFullBodyCatProps) {
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);

  // Alternate rear-view walk frames smoothly while leading the visitor down the trail
  useEffect(() => {
    if (pose !== "walk-back") return;
    const id = window.setInterval(() => {
      setWalkFrame((prev) => (prev === 0 ? 1 : 0));
    }, 235);
    return () => window.clearInterval(id);
  }, [pose]);

  const activeSprite =
    pose === "front"
      ? "front"
      : pose === "lookback"
        ? "lookback"
        : pose === "push-door"
          ? "walk-2"
          : walkFrame === 0
            ? "walk-1"
            : "walk-2";

  const motionClass =
    pose === "front"
      ? "intro-cat-head-curious"
      : pose === "walk-back"
        ? "intro-cat-trot"
        : pose === "lookback"
          ? "animate-[intro-cat-head-curious_3.4s_ease-in-out_infinite]"
          : "";

  return (
    <div
      className={`relative select-none ${className}`}
      aria-hidden="true"
    >
      {/* Cute curious "¿?" bubble floating above right ear during Scene 1 */}
      {curious && (
        <div className="intro-question-float pointer-events-none absolute -top-2 right-[12%] z-[5] flex h-8 w-8 items-center justify-center rounded-full border-[2.5px] border-[#4A2B29] bg-[#FFFDF9] text-[13px] font-extrabold text-[#F699A8] shadow-[0_6px_14px_rgba(74,43,41,0.18)] sm:h-9 sm:w-9 sm:text-[14px]">
          ¿?
        </div>
      )}

      {/* Soft grounded shadow anchored beneath the cat's paws */}
      <div
        className="pointer-events-none absolute bottom-[3%] left-1/2 h-[14%] w-[64%] -translate-x-1/2 rounded-full bg-[#4A2B29]/22 blur-[3px] transition-transform duration-300"
        style={{
          transform:
            pose === "walk-back"
              ? "translateX(-50%) scaleX(0.92)"
              : "translateX(-50%) scaleX(1)",
        }}
      />

      {/* Animated Sprite Container */}
      <div
        className={`relative h-full w-full origin-bottom transition-transform duration-500 ${motionClass}`}
        style={{
          transform:
            pose === "push-door"
              ? "scale(0.96)"
              : undefined,
        }}
      >
        {/* Front sitting sprite (Scene 1: Encounter) */}
        <img
          src="/images/intro/cat-front.png"
          alt=""
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,43,41,0.12)] transition-opacity duration-200 ${
            activeSprite === "front" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Lookback inviting sprite (Scene 1: Invite) */}
        <img
          src="/images/intro/cat-lookback.png"
          alt=""
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,43,41,0.12)] transition-opacity duration-200 ${
            activeSprite === "lookback" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Rear walk frame 1 (left paw lifted, tail left) */}
        <img
          src="/images/intro/cat-walk-1.png"
          alt=""
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,43,41,0.12)] ${
            activeSprite === "walk-1" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Rear walk frame 2 (right paw lifted, tail right) */}
        <img
          src="/images/intro/cat-walk-2.png"
          alt=""
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,43,41,0.12)] ${
            activeSprite === "walk-2" ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
