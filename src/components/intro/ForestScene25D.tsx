"use client";

import type { CSSProperties } from "react";

interface ForestScene25DProps {
  doorOpen: boolean;
  zoomingThrough: boolean;
  walking?: boolean;
  isMobile?: boolean;
}

const FLOATING_PETALS = [
  { left: "14%", top: "16%", delay: "0s", dur: "7.2s", size: 11, color: "#FFD6E7" },
  { left: "28%", top: "10%", delay: "1.4s", dur: "8.1s", size: 9, color: "#F699A8" },
  { left: "64%", top: "14%", delay: "0.7s", dur: "6.8s", size: 12, color: "#FFD6E7" },
  { left: "78%", top: "22%", delay: "2.2s", dur: "7.6s", size: 10, color: "#F699A8" },
  { left: "44%", top: "18%", delay: "3.1s", dur: "8.5s", size: 9, color: "#FFD6E7" },
  { left: "86%", top: "12%", delay: "1.9s", dur: "7.4s", size: 11, color: "#FFD6E7" },
];

const FIREFLIES = [
  { left: "20%", top: "48%", delay: "0s", size: 6 },
  { left: "34%", top: "36%", delay: "1.1s", size: 5 },
  { left: "68%", top: "42%", delay: "0.6s", size: 7 },
  { left: "80%", top: "54%", delay: "2.0s", size: 5 },
  { left: "52%", top: "30%", delay: "1.5s", size: 6 },
  { left: "24%", top: "64%", delay: "2.4s", size: 5 },
];

/**
 * Illustrated Kawaii Pine Tree SVG strictly matching the warm #4A2B29 contour style
 * and green palette (#B8D8BA, #84B587, #4A7C59, #244A36, #1B3829).
 */
function KawaiiPineTree({
  fillMain,
  fillShade,
  fillHighlight,
  className = "",
  swayDelay = "0s",
}: {
  fillMain: string;
  fillShade: string;
  fillHighlight: string;
  className?: string;
  swayDelay?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 260"
      className={`intro-tree-sway pointer-events-none select-none overflow-visible ${className}`}
      style={{ animationDelay: swayDelay }}
      aria-hidden="true"
    >
      {/* Rounded trunk */}
      <path
        d="M 76 205 L 74 252 C 74 256, 106 256, 106 252 L 104 205 Z"
        fill="#8E624E"
        stroke="#4A2B29"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Bottom tier foliage */}
      <path
        d="M 90 108 C 52 136, 22 178, 18 196 C 16 208, 42 216, 90 216 C 138 216, 164 208, 162 196 C 158 178, 128 136, 90 108 Z"
        fill={fillMain}
        stroke="#4A2B29"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M 90 214 C 134 214, 158 206, 159 196 C 155 182, 134 150, 108 126 C 122 154, 124 190, 90 214 Z"
        fill={fillShade}
        opacity="0.45"
      />

      {/* Middle tier foliage */}
      <path
        d="M 90 58 C 58 84, 34 124, 30 142 C 28 154, 52 162, 90 162 C 128 162, 152 154, 150 142 C 146 124, 122 84, 90 58 Z"
        fill={fillMain}
        stroke="#4A2B29"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M 90 160 C 124 160, 146 152, 147 142 C 144 128, 126 98, 104 76 C 116 102, 118 138, 90 160 Z"
        fill={fillShade}
        opacity="0.42"
      />

      {/* Top crown tier */}
      <path
        d="M 90 14 C 68 38, 48 74, 46 92 C 44 104, 62 112, 90 112 C 118 112, 136 104, 134 92 C 132 74, 112 38, 90 14 Z"
        fill={fillMain}
        stroke="#4A2B29"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* Gentle sunlit left highlight */}
      <path
        d="M 85 28 C 72 48, 59 74, 57 88"
        fill="none"
        stroke={fillHighlight}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M 74 84 C 60 104, 46 126, 44 140"
        fill="none"
        stroke={fillHighlight}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.42"
      />
    </svg>
  );
}

/**
 * Illustrated Kawaii Flowering Bush SVG with dainty 5-petal pink blossoms,
 * matching the exact warm #4A2B29 outline style of the cat and pine trees.
 */
function KawaiiFlowerBush({
  fillMain = "#4A7C59",
  fillLight = "#84B587",
  className = "",
}: {
  fillMain?: string;
  fillLight?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 130 76"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="65" cy="68" rx="54" ry="7" fill="#244A36" opacity="0.24" />
      {/* Scalloped bush silhouette */}
      <path
        d="M 16 64 C 8 64, 6 50, 15 44 C 12 31, 27 22, 40 27 C 47 13, 74 12, 84 25 C 97 20, 114 29, 112 43 C 122 48, 120 64, 108 64 Z"
        fill={fillMain}
        stroke="#4A2B29"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Soft top highlight puff */}
      <path
        d="M 28 38 C 32 25, 50 20, 62 24 C 54 31, 40 36, 28 38 Z"
        fill={fillLight}
        opacity="0.7"
      />
      {/* Blossom 1 (left - soft pastel pink) */}
      <g transform="translate(34, 42)">
        <circle cx="0" cy="-6" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="5.7" cy="-1.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="3.5" cy="4.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="-3.5" cy="4.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="-5.7" cy="-1.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="3.4" fill="#F5A65B" />
      </g>
      {/* Blossom 2 (top center - vivid berry-rose pink) */}
      <g transform="translate(66, 30)">
        <circle cx="0" cy="-6.2" r="5" fill="#F684B0" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="5.9" cy="-1.9" r="5" fill="#F684B0" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="3.6" cy="5" r="5" fill="#F684B0" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="-3.6" cy="5" r="5" fill="#F684B0" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="-5.9" cy="-1.9" r="5" fill="#F684B0" stroke="#4A2B29" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="3.5" fill="#FFFDF9" />
      </g>
      {/* Blossom 3 (right - blush pink) */}
      <g transform="translate(94, 46)">
        <circle cx="0" cy="-5.2" r="4.3" fill="#F699A8" stroke="#4A2B29" strokeWidth="1.5" />
        <circle cx="5" cy="-1.6" r="4.3" fill="#F699A8" stroke="#4A2B29" strokeWidth="1.5" />
        <circle cx="3.1" cy="4.2" r="4.3" fill="#F699A8" stroke="#4A2B29" strokeWidth="1.5" />
        <circle cx="-3.1" cy="4.2" r="4.3" fill="#F699A8" stroke="#4A2B29" strokeWidth="1.5" />
        <circle cx="-5" cy="-1.6" r="4.3" fill="#F699A8" stroke="#4A2B29" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="3" fill="#FFF6EB" />
      </g>
    </svg>
  );
}

/**
 * Clean, grounded Storybook Kawaii Garden Arch Doorway anchored directly at the end of the forest path.
 * Uses symmetrical double doors swinging smoothly inward (rotateY) to reveal a warm #FFFDF9 portal
 * matching the exact portfolio background color for a seamless glide-through transition.
 */
function CozyForestDoorway({
  doorOpen,
  isMobile = false,
}: {
  doorOpen: boolean;
  isMobile?: boolean;
}) {
  return (
    <div
      className="relative h-[220px] w-[188px] sm:h-[275px] sm:w-[234px]"
      style={isMobile ? undefined : { perspective: "1000px" }}
      aria-hidden="true"
    >
      {/* Subtle sunlit clearing aura behind the arch */}
      <div
        className={`pointer-events-none absolute -inset-12 rounded-full transition-all duration-[900ms] ease-out ${
          doorOpen
            ? "scale-150 bg-[radial-gradient(circle,rgba(255,253,249,0.96)_0%,rgba(255,246,235,0.68)_46%,transparent_76%)] opacity-100"
            : "scale-100 bg-[radial-gradient(circle,rgba(255,253,249,0.72)_0%,rgba(255,214,231,0.22)_48%,transparent_72%)] opacity-80"
        }`}
      />

      {/* Soft bushy matcha foliage grounding the base of the archway into the forest floor */}
      <svg
        viewBox="0 0 280 76"
        className="pointer-events-none absolute -bottom-3 left-1/2 z-[1] h-[64px] w-[260px] -translate-x-1/2 overflow-visible sm:h-[74px] sm:w-[300px]"
      >
        {/* Ground shadow */}
        <ellipse cx="140" cy="64" rx="116" ry="12" fill="#244A36" opacity="0.26" />
        {/* Left bush cluster */}
        <circle cx="34" cy="48" r="22" fill="#4A7C59" stroke="#4A2B29" strokeWidth="3.5" />
        <circle cx="56" cy="54" r="18" fill="#84B587" stroke="#4A2B29" strokeWidth="3.5" />
        <circle cx="42" cy="44" r="4.5" fill="#FFD6E7" />
        <circle cx="56" cy="52" r="3.5" fill="#F699A8" />
        {/* Right bush cluster */}
        <circle cx="246" cy="48" r="22" fill="#4A7C59" stroke="#4A2B29" strokeWidth="3.5" />
        <circle cx="224" cy="54" r="18" fill="#84B587" stroke="#4A2B29" strokeWidth="3.5" />
        <circle cx="238" cy="44" r="4.5" fill="#FFD6E7" />
        <circle cx="224" cy="52" r="3.5" fill="#F699A8" />
      </svg>

      {/* Arch Cream-Wood Outer Frame */}
      <div className="relative z-[2] h-full w-full rounded-t-[112px] rounded-b-[12px] border-[4px] border-[#4A2B29] bg-[#FFF6EB] p-3 pb-0 shadow-[0_14px_30px_rgba(27,56,41,0.26)]">
        {/* Delicate pastel-green & pink blossom garland accent at arch crown */}
        <div className="pointer-events-none absolute -top-3.5 left-1/2 z-[6] flex -translate-x-1/2 items-center gap-1.5 rounded-full border-[3px] border-[#4A2B29] bg-[#84B587] px-3 py-1 shadow-xs">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFD6E7]" />
          <span className="h-3 w-3 rounded-full bg-[#F699A8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFFDF9]" />
          <span className="h-3 w-3 rounded-full bg-[#F699A8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFD6E7]" />
        </div>

        {/* Portal Opening: Reveals serene warm #FFFDF9 light matching the portfolio canvas */}
        <div className="relative flex h-full w-full overflow-hidden rounded-t-[96px] rounded-b-[6px] border-[3px] border-[#4A2B29] bg-[#FFFDF9]">
          {/* Radiant soft warm glow inside open doorway */}
          <div
            className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,#FFFDF9_0%,#FFFDF9_56%,#FFF6EB_88%,#FFD6E7_100%)] transition-opacity duration-700 ${
              doorOpen ? "opacity-100" : "opacity-65"
            }`}
          />

          {/* Left Symmetrical Door Leaf (3D swing on PC, glitch-free slide on mobile) */}
          <div
            className="relative z-[3] h-full w-1/2 origin-left border-r-[2.5px] border-[#4A2B29] bg-gradient-to-b from-[#FFF6EB] via-[#FFEBF2] to-[#FFD6E7] transition-transform duration-[680ms] ease-out lg:duration-[950ms] lg:ease-[cubic-bezier(0.22,0.88,0.3,1)]"
            style={
              isMobile
                ? {
                    transform: doorOpen
                      ? "translate3d(-94%, 0, 0)"
                      : "translate3d(0, 0, 0)",
                  }
                : {
                    transformStyle: "preserve-3d",
                    transform: doorOpen ? "rotateY(-106deg)" : "rotateY(0deg)",
                  }
            }
          >
            {/* Upper curved window pane */}
            <div className="mx-auto mt-6 h-[40%] w-[74%] rounded-tl-[64px] rounded-tr-[6px] rounded-b-[8px] border-[2.5px] border-[#4A2B29] bg-[#FFFDF9] shadow-inner" />
            {/* Lower decorative wood panel */}
            <div className="mx-auto mt-3 h-[30%] w-[74%] rounded-[8px] border-[2.5px] border-[#4A2B29] bg-[#FFF6EB]/90" />
            {/* Warm peach-gold knob */}
            <span className="absolute top-[54%] right-2 h-3.5 w-3.5 rounded-full border-[2px] border-[#4A2B29] bg-[#F5A65B] shadow-[inset_1px_1px_0_#FFFDF9]" />
          </div>

          {/* Right Symmetrical Door Leaf (3D swing on PC, glitch-free slide on mobile) */}
          <div
            className="relative z-[3] h-full w-1/2 origin-right bg-gradient-to-b from-[#FFF6EB] via-[#FFEBF2] to-[#FFD6E7] transition-transform duration-[680ms] ease-out lg:duration-[950ms] lg:ease-[cubic-bezier(0.22,0.88,0.3,1)]"
            style={
              isMobile
                ? {
                    transform: doorOpen
                      ? "translate3d(94%, 0, 0)"
                      : "translate3d(0, 0, 0)",
                  }
                : {
                    transformStyle: "preserve-3d",
                    transform: doorOpen ? "rotateY(106deg)" : "rotateY(0deg)",
                  }
            }
          >
            {/* Upper curved window pane */}
            <div className="mx-auto mt-6 h-[40%] w-[74%] rounded-tl-[6px] rounded-tr-[64px] rounded-b-[8px] border-[2.5px] border-[#4A2B29] bg-[#FFFDF9] shadow-inner" />
            {/* Lower decorative wood panel */}
            <div className="mx-auto mt-3 h-[30%] w-[74%] rounded-[8px] border-[2.5px] border-[#4A2B29] bg-[#FFF6EB]/90" />
            {/* Warm peach-gold knob */}
            <span className="absolute top-[54%] left-2 h-3.5 w-3.5 rounded-full border-[2px] border-[#4A2B29] bg-[#F5A65B] shadow-[inset_1px_1px_0_#FFFDF9]" />
          </div>
        </div>
      </div>

      {/* Warm cream threshold stone firmly planted on the path */}
      <div className="relative z-[3] mx-auto -mt-1.5 h-4 w-[108%] -translate-x-[3.7%] rounded-full border-[3px] border-[#4A2B29] bg-[#FFF6EB] shadow-xs" />
    </div>
  );
}

export function ForestScene25D({
  doorOpen,
  zoomingThrough,
  walking = false,
  isMobile = false,
}: ForestScene25DProps) {
  const mobileEntered = walking || zoomingThrough;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      style={
        (isMobile
          ? {
              transformOrigin: "50% 47%",
              transform: zoomingThrough
                ? "translate3d(0, 0, 0) scale(1.36)"
                : "translate3d(0, 0, 0) scale(1)",
              transition: zoomingThrough
                ? "transform 0.72s cubic-bezier(0.22, 0.8, 0.3, 1)"
                : "none",
            }
          : {
              // Anchored directly to the exact doorway portal center so zooming glides cleanly inside
              transformOrigin: "50% 47%",
              transform: zoomingThrough
                ? "translate3d(0, 0, 0) scale(3.15)"
                : "translate3d(calc(var(--bob-x, 0px)), calc(var(--bob-y, 0px)), 0) rotate(calc(var(--bob-r, 0deg)))",
              transition: zoomingThrough
                ? "transform 1.1s cubic-bezier(0.36, 0.04, 0.22, 1)"
                : "none",
            }) as CSSProperties
      }
      aria-hidden="true"
    >
      {/* 1. Sky & Warm Sunlit Forest Canopy Atmosphere */}
      <div
        className="absolute -inset-6"
        style={{
          background:
            "linear-gradient(180deg, #E8F3E8 0%, #FFFDF9 38%, #E4F2E5 62%, #B8D8BA 100%)",
          transform:
            "translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -4px), 0)",
        }}
      />

      {/* Soft Diagonal Sunbeams filtering from upper canopy toward clearing */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(112deg, transparent 18%, rgba(255,253,249,0.58) 28%, transparent 38%), linear-gradient(104deg, transparent 50%, rgba(255,214,231,0.32) 60%, transparent 72%)",
          transform:
            "translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -6px), 0)",
        }}
      />

      {/* Soft Sunlit Clearing Mist at Horizon (keeps Scene 1 serene before doorway emerges) */}
      <div
        className="pointer-events-none absolute top-[32%] left-1/2 h-[220px] w-[320px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,253,249,0.86)_0%,rgba(255,246,235,0.42)_48%,transparent_74%)] sm:h-[260px] sm:w-[440px]"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -12px), calc(var(--py, 0) * -6px), 0)",
        }}
      />

      {/* 2. Distant Rolling Hills + Misty Pine Silhouette Horizon */}
      <div
        className="absolute inset-x-[-8%] top-[41%] bottom-0"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -12px), calc(var(--py, 0) * -7px), 0) scale(calc(1 + var(--walk, 0) * 0.14))",
        }}
      >
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Soft pastel-matcha distant ridge */}
          <path
            d="M 0 110 Q 320 40 720 96 T 1440 85 L 1440 520 L 0 520 Z"
            fill="#B8D8BA"
          />
          {/* Mid meadow ground */}
          <path
            d="M 0 150 Q 420 115 720 132 T 1440 145 L 1440 520 L 0 520 Z"
            fill="#84B587"
          />
          {/* Deeper foreground meadow shade */}
          <path
            d="M 0 245 Q 380 210 720 225 T 1440 240 L 1440 520 L 0 520 Z"
            fill="#4A7C59"
            opacity="0.58"
          />
        </svg>
      </div>

      {/* 3. Perspective Winding Forest Trail (converging cleanly into the doorway threshold) */}
      <div
        className="absolute inset-x-0 top-[46%] bottom-[-6%] flex justify-center"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -16px), calc(var(--py, 0) * -6px), 0) scale(calc(1 + var(--walk, 0) * 0.22))",
          transformOrigin: "50% 24%",
        }}
      >
        <svg
          viewBox="0 0 900 500"
          preserveAspectRatio="none"
          className="h-full w-full max-w-[1440px]"
        >
          {/* Trail soft shadow border */}
          <path
            d="M 412 52 C 414 140, 355 260, 185 500 L 715 500 C 545 260, 486 140, 488 52 Z"
            fill="#4A2B29"
            opacity="0.16"
          />
          {/* Warm cream-vanilla forest path */}
          <path
            d="M 418 52 C 420 140, 366 260, 204 500 L 696 500 C 534 260, 480 140, 482 52 Z"
            fill="#FFF6EB"
            stroke="#4A2B29"
            strokeWidth="3"
            strokeOpacity="0.45"
          />
          {/* Subtle stepping stone ovals along the trail */}
          <ellipse cx="450" cy="145" rx="22" ry="6" fill="#F2E2D0" />
          <ellipse cx="436" cy="215" rx="30" ry="8" fill="#F2E2D0" />
          <ellipse cx="468" cy="296" rx="40" ry="10" fill="#F2E2D0" />
          <ellipse cx="432" cy="390" rx="52" ry="12" fill="#F2E2D0" />

          {/* Dainty kawaii 5-petal pink wildflowers lining the meadow edges of the trail */}
          {[
            { x: 356, y: 175, s: 0.72, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 546, y: 184, s: 0.7, fill: "#F699A8", center: "#FFFDF9" },
            { x: 318, y: 248, s: 0.88, fill: "#F684B0", center: "#FFFDF9" },
            { x: 294, y: 266, s: 0.66, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 584, y: 256, s: 0.86, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 608, y: 274, s: 0.68, fill: "#F684B0", center: "#FFFDF9" },
            { x: 258, y: 348, s: 1.05, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 226, y: 368, s: 0.82, fill: "#F684B0", center: "#FFFDF9" },
            { x: 644, y: 342, s: 1.05, fill: "#F699A8", center: "#FFFDF9" },
            { x: 676, y: 364, s: 0.84, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 188, y: 440, s: 1.15, fill: "#F684B0", center: "#FFFDF9" },
            { x: 222, y: 458, s: 0.9, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 712, y: 432, s: 1.15, fill: "#FFD6E7", center: "#F5A65B" },
            { x: 682, y: 454, s: 0.9, fill: "#F684B0", center: "#FFFDF9" },
          ].map((fl, i) => (
            <g
              key={`trail-flower-${i}`}
              transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}
            >
              {/* Tiny soft grass leaves underneath */}
              <ellipse cx="-6" cy="5" rx="6" ry="2.6" fill="#244A36" opacity="0.45" transform="rotate(-18 -6 5)" />
              <ellipse cx="6" cy="5" rx="6" ry="2.6" fill="#244A36" opacity="0.45" transform="rotate(18 6 5)" />
              {/* 5 rounded petals */}
              <circle cx="0" cy="-6" r="5" fill={fl.fill} stroke="#4A2B29" strokeWidth="1.6" />
              <circle cx="5.7" cy="-1.8" r="5" fill={fl.fill} stroke="#4A2B29" strokeWidth="1.6" />
              <circle cx="3.5" cy="4.8" r="5" fill={fl.fill} stroke="#4A2B29" strokeWidth="1.6" />
              <circle cx="-3.5" cy="4.8" r="5" fill={fl.fill} stroke="#4A2B29" strokeWidth="1.6" />
              <circle cx="-5.7" cy="-1.8" r="5" fill={fl.fill} stroke="#4A2B29" strokeWidth="1.6" />
              <circle cx="0" cy="0" r="3.4" fill={fl.center} />
            </g>
          ))}
        </svg>
      </div>

      {/* 4. Distant Background Pine Layer (soft matcha #84B587) */}
      <div
        className="absolute inset-0"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -8px), 0) scale(calc(1 + var(--walk, 0) * 0.34))",
          transformOrigin: "50% 52%",
        }}
      >
        <KawaiiPineTree
          fillMain="#84B587"
          fillShade="#4A7C59"
          fillHighlight="#B8D8BA"
          className="absolute bottom-[40%] left-[16%] aspect-[180/260] h-auto w-[clamp(86px,26vw,116px)] opacity-90 md:left-[22%] md:h-[205px] md:w-[140px]"
          swayDelay="-0.6s"
        />
        <KawaiiPineTree
          fillMain="#84B587"
          fillShade="#4A7C59"
          fillHighlight="#B8D8BA"
          className="absolute right-[16%] bottom-[40%] aspect-[180/260] h-auto w-[clamp(86px,26vw,116px)] opacity-90 md:right-[22%] md:h-[205px] md:w-[140px]"
          swayDelay="-2.1s"
        />
        <KawaiiPineTree
          fillMain="#B8D8BA"
          fillShade="#84B587"
          fillHighlight="#FFFDF9"
          className="absolute bottom-[44%] left-[31%] aspect-[180/260] h-auto w-[clamp(68px,20vw,92px)] opacity-85 md:left-[34%] md:h-[155px] md:w-[110px]"
          swayDelay="-1.2s"
        />
        <KawaiiPineTree
          fillMain="#B8D8BA"
          fillShade="#84B587"
          fillHighlight="#FFFDF9"
          className="absolute right-[31%] bottom-[44%] aspect-[180/260] h-auto w-[clamp(68px,20vw,92px)] opacity-85 md:right-[34%] md:h-[155px] md:w-[110px]"
          swayDelay="-3.0s"
        />
        {/* Small flowering bushes tucked subtly beside the distant pines */}
        <KawaiiFlowerBush
          fillMain="#84B587"
          fillLight="#B8D8BA"
          className="absolute bottom-[39.5%] left-[19%] h-[40px] w-[68px] opacity-95 sm:h-[52px] sm:w-[88px]"
        />
        <KawaiiFlowerBush
          fillMain="#84B587"
          fillLight="#B8D8BA"
          className="absolute right-[19%] bottom-[39.5%] h-[40px] w-[68px] opacity-95 sm:h-[52px] sm:w-[88px]"
        />
      </div>

      {/* 5. Grounded Cozy Kawaii Doorway — emerges naturally from the sunlit clearing during the walk */}
      <div
        className="absolute bottom-[39dvh] left-1/2 z-[3]"
        style={
          isMobile
            ? {
                transformOrigin: "50% 92%",
                transform: mobileEntered
                  ? "translate3d(-50%, 0, 0) scale(0.96)"
                  : "translate3d(-50%, -12px, 0) scale(0.54)",
                opacity: mobileEntered ? 1 : 0,
                transition:
                  "transform 1.45s cubic-bezier(0.22, 0.8, 0.3, 1), opacity 0.9s ease-out",
              }
            : {
                transformOrigin: "50% 92%",
                transform:
                  "translate3d(calc(-50% + var(--px, 0) * -16px), calc(var(--py, 0) * -8px + (1 - var(--walk, 0)) * -18px), 0) scale(calc(0.32 + var(--walk, 0) * 0.72))",
                opacity: "var(--door-opacity, 0)",
              }
        }
      >
        <CozyForestDoorway doorOpen={doorOpen} isMobile={isMobile} />
      </div>

      {/* 6. Mid-Depth Pine Layer (#4A7C59) — sweeps smoothly outward as you walk */}
      <div
        className="absolute inset-0 z-[4]"
        style={
          isMobile
            ? undefined
            : {
                transform:
                  "translate3d(calc(var(--px, 0) * -24px), calc(var(--py, 0) * -12px), 0)",
              }
        }
      >
        <div
          className="absolute bottom-[25%] -left-[3%] md:bottom-[24%] md:left-[10%]"
          style={
            isMobile
              ? {
                  transform: mobileEntered
                    ? "translate3d(-18vw, 6vh, 0) scale(1.18)"
                    : "translate3d(0, 0, 0) scale(1)",
                  transition: "transform 1.5s ease-out",
                }
              : {
                  transform:
                    "translate3d(calc(var(--walk, 0) * -24vw), calc(var(--walk, 0) * 14vh), 0) scale(calc(1 + var(--walk, 0) * 0.95))",
                }
          }
        >
          <KawaiiPineTree
            fillMain="#4A7C59"
            fillShade="#244A36"
            fillHighlight="#84B587"
            className="aspect-[180/260] h-auto w-[clamp(112px,33vw,152px)] md:h-[310px] md:w-[215px]"
            swayDelay="-0.4s"
          />
          <KawaiiFlowerBush
            fillMain="#4A7C59"
            fillLight="#84B587"
            className="absolute -right-6 -bottom-2 hidden h-[44px] w-[76px] lg:block md:-right-10 md:h-[68px] md:w-[116px]"
          />
        </div>
        <div
          className="absolute -right-[3%] bottom-[25%] md:right-[10%] md:bottom-[24%]"
          style={
            isMobile
              ? {
                  transform: mobileEntered
                    ? "translate3d(18vw, 6vh, 0) scale(1.18)"
                    : "translate3d(0, 0, 0) scale(1)",
                  transition: "transform 1.5s ease-out",
                }
              : {
                  transform:
                    "translate3d(calc(var(--walk, 0) * 24vw), calc(var(--walk, 0) * 14vh), 0) scale(calc(1 + var(--walk, 0) * 0.95))",
                }
          }
        >
          <KawaiiPineTree
            fillMain="#4A7C59"
            fillShade="#244A36"
            fillHighlight="#84B587"
            className="aspect-[180/260] h-auto w-[clamp(112px,33vw,152px)] md:h-[310px] md:w-[215px]"
            swayDelay="-2.5s"
          />
          <KawaiiFlowerBush
            fillMain="#4A7C59"
            fillLight="#84B587"
            className="absolute -bottom-2 -left-6 hidden h-[44px] w-[76px] lg:block md:-left-10 md:h-[68px] md:w-[116px]"
          />
        </div>
      </div>

      {/* 7. Near-Depth Pine Layer (#244A36) — strong 2.5D forward parallax pass */}
      <div
        className="absolute inset-0 z-[5]"
        style={
          isMobile
            ? undefined
            : {
                transform:
                  "translate3d(calc(var(--px, 0) * -36px), calc(var(--py, 0) * -16px), 0)",
              }
        }
      >
        <div
          className="absolute bottom-[10%] -left-[12%] md:bottom-[8%] md:-left-[4%]"
          style={
            isMobile
              ? {
                  transform: mobileEntered
                    ? "translate3d(-32vw, 12vh, 0)"
                    : "translate3d(0, 0, 0)",
                  opacity: mobileEntered ? 0 : 1,
                  transition: "transform 1.3s ease-out, opacity 0.95s ease-out",
                }
              : {
                  transform:
                    "translate3d(calc(var(--walk, 0) * -38vw), calc(var(--walk, 0) * 24vh), 0) scale(calc(1 + var(--walk, 0) * 1.45))",
                  opacity: "var(--near-opacity, 1)",
                }
          }
        >
          <KawaiiPineTree
            fillMain="#244A36"
            fillShade="#1B3829"
            fillHighlight="#4A7C59"
            className="aspect-[180/260] h-auto w-[clamp(124px,36vw,168px)] md:h-[400px] md:w-[280px]"
            swayDelay="-1.5s"
          />
        </div>
        <div
          className="absolute -right-[12%] bottom-[10%] md:-right-[4%] md:bottom-[8%]"
          style={
            isMobile
              ? {
                  transform: mobileEntered
                    ? "translate3d(32vw, 12vh, 0)"
                    : "translate3d(0, 0, 0)",
                  opacity: mobileEntered ? 0 : 1,
                  transition: "transform 1.3s ease-out, opacity 0.95s ease-out",
                }
              : {
                  transform:
                    "translate3d(calc(var(--walk, 0) * 38vw), calc(var(--walk, 0) * 24vh), 0) scale(calc(1 + var(--walk, 0) * 1.45))",
                  opacity: "var(--near-opacity, 1)",
                }
          }
        >
          <KawaiiPineTree
            fillMain="#244A36"
            fillShade="#1B3829"
            fillHighlight="#4A7C59"
            className="aspect-[180/260] h-auto w-[clamp(124px,36vw,168px)] md:h-[400px] md:w-[280px]"
            swayDelay="-3.4s"
          />
        </div>
      </div>

      {/* 8. Framing Foreground Dark Pine Boughs (#1B3829) — Desktop only (reduces mobile GPU overdraw) */}
      <div
        className="absolute inset-0 z-[8] hidden lg:block"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -48px), calc(var(--py, 0) * -20px), 0)",
        }}
      >
        <div
          className="absolute -bottom-[8%] -left-[18%] md:-bottom-[10%] md:-left-[11%]"
          style={{
            transform:
              "translate3d(calc(var(--walk, 0) * -46vw), calc(var(--walk, 0) * 26vh), 0) scale(calc(1 + var(--walk, 0) * 1.7))",
            opacity: "var(--fg-opacity, 1)",
          }}
        >
          <KawaiiPineTree
            fillMain="#1B3829"
            fillShade="#1B3829"
            fillHighlight="#244A36"
            className="aspect-[180/260] h-auto w-[clamp(136px,39vw,182px)] md:h-[460px] md:w-[320px]"
            swayDelay="-0.9s"
          />
        </div>
        <div
          className="absolute -right-[18%] -bottom-[8%] md:-right-[11%] md:-bottom-[10%]"
          style={{
            transform:
              "translate3d(calc(var(--walk, 0) * 46vw), calc(var(--walk, 0) * 26vh), 0) scale(calc(1 + var(--walk, 0) * 1.7))",
            opacity: "var(--fg-opacity, 1)",
          }}
        >
          <KawaiiPineTree
            fillMain="#1B3829"
            fillShade="#1B3829"
            fillHighlight="#244A36"
            className="aspect-[180/260] h-auto w-[clamp(136px,39vw,182px)] md:h-[460px] md:w-[320px]"
            swayDelay="-2.8s"
          />
        </div>
      </div>

      {/* 9. Floating Pastel Petals & Warm Cream Fireflies (lightweight on mobile) */}
      <div
        className="absolute inset-0 z-[9]"
        style={
          isMobile
            ? undefined
            : {
                transform:
                  "translate3d(calc(var(--px, 0) * -28px), calc(var(--py, 0) * -14px), 0)",
              }
        }
      >
        {FLOATING_PETALS.map((p, idx) => (
          <span
            key={`petal-${idx}`}
            className={`intro-petal-drift absolute rounded-tl-[70%] rounded-tr-[30%] rounded-br-[70%] rounded-bl-[30%] ${
              idx >= 2 ? "hidden lg:block" : ""
            }`}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size * 0.72,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.dur,
              boxShadow: isMobile ? undefined : "0 0 8px rgba(255, 214, 231, 0.7)",
            }}
          />
        ))}
        {FIREFLIES.map((f, idx) => (
          <span
            key={`firefly-${idx}`}
            className="intro-firefly absolute hidden rounded-full bg-[#FFFDF9] lg:block"
            style={{
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
              animationDelay: f.delay,
              boxShadow: "0 0 12px 3px rgba(255, 246, 235, 0.9)",
            }}
          />
        ))}
      </div>

      {/* Soft Warm Forest-Edge Vignette (no pure black!) */}
      <div
        className="pointer-events-none absolute inset-0 z-[10]"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, transparent 56%, rgba(27, 56, 41, 0.28) 100%)",
        }}
      />
    </div>
  );
}
