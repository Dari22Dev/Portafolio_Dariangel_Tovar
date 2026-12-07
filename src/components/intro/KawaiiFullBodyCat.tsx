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
const CAT_SPRITES = [
  { id: "front", base: "/images/intro/cat-front" },
  { id: "lookback", base: "/images/intro/cat-lookback" },
  { id: "walk-1", base: "/images/intro/cat-walk-1" },
  { id: "walk-2", base: "/images/intro/cat-walk-2" },
] as const;

export function KawaiiFullBodyCat({
  pose,
  curious = false,
  className = "h-[clamp(165px,48vw,210px)] w-[clamp(165px,48vw,210px)] md:h-[244px] md:w-[244px]",
}: KawaiiFullBodyCatProps) {
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);

  // Preload WebP cat sprites once on mount for zero-flicker pose swaps
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    for (const sprite of CAT_SPRITES) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = isMobile ? `${sprite.base}-sm.webp` : `${sprite.base}.webp`;
    }
  }, []);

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
        {CAT_SPRITES.map((sprite) => {
          const isActive = activeSprite === sprite.id;
          const fadeTransition =
            sprite.id === "front" || sprite.id === "lookback"
              ? "transition-opacity duration-200"
              : "";
          return (
            <img
              key={sprite.id}
              src={`${sprite.base}.webp`}
              srcSet={`${sprite.base}-sm.webp 280w, ${sprite.base}.webp 512w`}
              sizes="(max-width: 767px) 50vw, 244px"
              alt=""
              draggable={false}
              decoding="async"
              loading="eager"
              className={`pointer-events-none absolute inset-0 h-full w-full object-contain lg:drop-shadow-[0_6px_12px_rgba(74,43,41,0.12)] ${fadeTransition} ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
