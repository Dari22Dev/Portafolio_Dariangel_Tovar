"use client";

import { useState } from "react";

interface FollowRingButtonProps {
  visible: boolean;
  onFollow: () => void;
}

/**
 * Clean, cozy 3D tactile pill button in warm blush-rose (#F5B9C2 -> #E8A0AC)
 * with a deeper rose bottom ledge (#A55E6A), subtle top glossy highlight,
 * and warm dark-brown (#4A2B29) cat paw icon + "Seguir" label matching the intro art style.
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
            className="intro-click-burst pointer-events-none absolute -inset-2 rounded-full border-2 border-[#F4B6C2] bg-[#F4B6C2]/35"
            aria-hidden="true"
          />
        )}

        {/* Main Tactile Rounded Pill Button */}
        <span className="relative inline-flex min-w-[186px] items-center justify-center gap-3 overflow-hidden rounded-full border-[2.5px] border-[#C57D89] bg-gradient-to-b from-[#FBCED6] via-[#F2B4BE] to-[#E69CA8] px-8 py-3.5 text-[18px] font-bold tracking-[0.01em] text-[#4A2B29] shadow-[0_6px_0_#A65F6B,0_12px_22px_rgba(74,43,41,0.22)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:from-[#FDD6DD] group-hover:via-[#F5BCC6] group-hover:to-[#ECA5B1] group-hover:shadow-[0_8px_0_#A65F6B,0_15px_26px_rgba(74,43,41,0.26)] group-active:translate-y-[4px] group-active:shadow-[0_2px_0_#A65F6B] sm:min-w-[206px] sm:px-9 sm:py-4 sm:text-[19px]">
          {/* Soft curved glossy sheen across top of pill */}
          <span
            className="pointer-events-none absolute top-[3px] right-[18px] left-[18px] h-[9px] rounded-full bg-gradient-to-b from-[#FFFDF9]/65 to-transparent"
            aria-hidden="true"
          />

          {/* Warm dark-brown cat paw icon */}
          <svg
            viewBox="0 0 24 24"
            className="relative z-[1] h-[23px] w-[23px] shrink-0 text-[#4A2B29] transition-transform duration-200 group-hover:scale-105"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="6.3" cy="10.2" r="2.35" />
            <circle cx="10.1" cy="6.6" r="2.25" />
            <circle cx="14.1" cy="6.6" r="2.25" />
            <circle cx="17.8" cy="10.2" r="2.35" />
            <path d="M12.05 11.4c-3.05 0-5.35 2.15-5.35 4.75 0 1.7 1.35 3.05 3.15 3.05.95 0 1.55-.35 2.2-.35s1.25.35 2.2.35c1.8 0 3.15-1.35 3.15-3.05 0-2.6-2.3-4.75-5.35-4.75z" />
          </svg>

          <span className="relative z-[1] leading-none">Seguir</span>
        </span>
      </button>
    </div>
  );
}
