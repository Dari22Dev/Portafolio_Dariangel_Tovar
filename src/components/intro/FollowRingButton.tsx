"use client";

import { useState } from "react";

interface FollowRingButtonProps {
  visible: boolean;
  onFollow: () => void;
}

/**
 * Clean, cozy 3D tactile pill button in vivid rose-fuchsia matching "Dariangel Tovar" (#D94D86),
 * with a deeper fuchsia bottom ledge (#8F2250), subtle glossy top sheen, and crisp cream-white
 * paw icon + "Seguir" label for strong visual contrast.
 */
export function FollowRingButton({ visible, onFollow }: FollowRingButtonProps) {
  const [clicked, setClicked] = useState(false);

  function handleActivate() {
    if (clicked) return;
    setClicked(true);
    onFollow();
  }

  return (
    <div
      className={`transition-all duration-400 ${
        visible && !clicked
          ? "pointer-events-auto translate-y-0 opacity-100"
          : clicked
            ? "pointer-events-none scale-105 opacity-0"
            : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={handleActivate}
        aria-label="Seguir al gatito por el bosque hacia el portafolio"
        className="group relative inline-flex cursor-pointer items-center justify-center focus-visible:outline-none"
      >
        {/* Subtle soft click ripple */}
        {clicked && (
          <span
            className="intro-click-burst pointer-events-none absolute -inset-2 rounded-full border-2 border-[#EC639C] bg-[#D94D86]/30"
            aria-hidden="true"
          />
        )}

        {/* Main Vivid Rose-Fuchsia Tactile Rounded Pill Button */}
        <span className="relative inline-flex min-w-[172px] items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#A12C5D] bg-gradient-to-b from-[#EC639C] via-[#D94D86] to-[#C23B73] px-9 py-3.5 text-[18px] font-bold tracking-[0.03em] text-[#FFFDF9] shadow-[0_6px_0_#8F2250,0_12px_24px_rgba(217,77,134,0.34)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:from-[#F270A6] group-hover:via-[#E0568F] group-hover:to-[#CB447C] group-hover:shadow-[0_8px_0_#8F2250,0_16px_28px_rgba(217,77,134,0.42)] group-active:translate-y-[4px] group-active:shadow-[0_2px_0_#8F2250] sm:min-w-[192px] sm:px-10 sm:py-4 sm:text-[19px]">
          {/* Soft curved glossy sheen across top of pill */}
          <span
            className="pointer-events-none absolute top-[3px] right-[18px] left-[18px] h-[9px] rounded-full bg-gradient-to-b from-[#FFFDF9]/45 to-transparent"
            aria-hidden="true"
          />

          <span className="relative z-[1] text-center leading-none drop-shadow-[0_1px_2px_rgba(143,34,80,0.35)]">
            Seguir
          </span>
        </span>
      </button>
    </div>
  );
}
