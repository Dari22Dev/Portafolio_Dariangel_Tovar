"use client";

import Image from "next/image";
import type { ProjectVisualType } from "@/data/portfolio";

export type CatMood = "idle" | "selected" | "dispensing";

export function PeekingTabbyCat({ mood = "idle" }: { mood?: CatMood }) {
  return (
    <div
      className={`pointer-events-none relative mx-auto h-[68px] w-[118px] select-none sm:h-[76px] sm:w-[132px] ${
        mood === "dispensing" ? "animate-cat-hop" : "animate-cat-breathe"
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 144 86" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="tabby-fur" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFC074" />
            <stop offset="100%" stopColor="#F39747" />
          </linearGradient>
          <linearGradient id="tabby-ear-in" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD2E4" />
            <stop offset="100%" stopColor="#F586B2" />
          </linearGradient>
          <filter id="cat-soft-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#A81C56" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Floating hearts when dispensing */}
        {mood === "dispensing" && (
          <g className="animate-heart-float">
            <path
              d="M20 20 C20 16 15 15 14 19 C13 15 8 16 8 20 C8 24 14 28 14 28 C14 28 20 24 20 20 Z"
              fill="#FC5B9E"
            />
            <path
              d="M134 16 C134 13 130 12 129 15 C128 12 124 13 124 16 C124 19.5 129 22.5 129 22.5 C129 22.5 134 19.5 134 16 Z"
              fill="#FC5B9E"
            />
          </g>
        )}

        <g filter="url(#cat-soft-shadow)">
          {/* Left Ear */}
          <g>
            <path
              d="M36 37 L29 11 C28 7.5 32 5.5 35.5 7.5 L57 22 Z"
              fill="url(#tabby-fur)"
              stroke="#4A2530"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M36.5 30 L34 15 L48.5 23.5 Z" fill="url(#tabby-ear-in)" />
          </g>

          {/* Right Ear (subtle twitch) */}
          <g className="animate-cat-ear">
            <path
              d="M108 37 L115 11 C116 7.5 112 5.5 108.5 7.5 L87 22 Z"
              fill="url(#tabby-fur)"
              stroke="#4A2530"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M107.5 30 L110 15 L95.5 23.5 Z" fill="url(#tabby-ear-in)" />
          </g>

          {/* Plump Head */}
          <ellipse
            cx="72"
            cy="49"
            rx="40"
            ry="29.5"
            fill="url(#tabby-fur)"
            stroke="#4A2530"
            strokeWidth="3"
          />

          {/* Cream lower muzzle */}
          <ellipse cx="72" cy="58" rx="22" ry="14" fill="#FFF8F0" />

          {/* Forehead & cheek tabby stripes */}
          <path
            d="M72 20.5 L72 30 M62.5 22.5 L64.5 29 M81.5 22.5 L79.5 29"
            stroke="#DB772A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M35 46 L43 47 M36 52 L44 52 M109 46 L101 47 M108 52 L100 52"
            stroke="#DB772A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Soft blush cheeks */}
          <ellipse cx="48" cy="56" rx="6.5" ry="3.8" fill="#FC5B9E" opacity="0.42" />
          <ellipse cx="96" cy="56" rx="6.5" ry="3.8" fill="#FC5B9E" opacity="0.42" />

          {/* Expressive Eyes based on mood */}
          {mood === "dispensing" ? (
            <g fill="none" stroke="#4A2530" strokeWidth="3.1" strokeLinecap="round">
              <path d="M48 48 Q54 41 60 48" />
              <path d="M84 48 Q90 41 96 48" />
            </g>
          ) : mood === "selected" ? (
            <g>
              <circle cx="54" cy="47" r="5.5" fill="#4A2530" />
              <circle cx="56" cy="45" r="2" fill="#FFFFFF" />
              <circle cx="52" cy="49" r="0.9" fill="#FFFFFF" />
              <circle cx="90" cy="47" r="5.5" fill="#4A2530" />
              <circle cx="92" cy="45" r="2" fill="#FFFFFF" />
              <circle cx="88" cy="49" r="0.9" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <circle cx="54" cy="47" r="5.3" fill="#4A2530" />
              <circle cx="55.8" cy="45.2" r="1.9" fill="#FFFFFF" />
              <circle cx="52.2" cy="48.8" r="0.9" fill="#FFFFFF" />
              <path
                d="M84 47.5 Q90 41.5 96 47.5"
                fill="none"
                stroke="#4A2530"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Tiny nose + :3 mouth */}
          <path
            d="M69 53 L75 53 L72 56.5 Z"
            fill="#FC5B9E"
            stroke="#4A2530"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M65.5 58.5 Q69 62 72 58.5 Q75 62 78.5 58.5"
            fill="none"
            stroke="#4A2530"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Paws gripping the top bezel */}
          <g>
            <ellipse
              cx="32"
              cy="74"
              rx="12.5"
              ry="9.2"
              fill="#FFF8F0"
              stroke="#4A2530"
              strokeWidth="2.8"
            />
            <path
              d="M27 78 L27 72 M32 79 L32 72 M37 78 L37 72"
              stroke="#DB772A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse
              cx="112"
              cy="74"
              rx="12.5"
              ry="9.2"
              fill="#FFF8F0"
              stroke="#4A2530"
              strokeWidth="2.8"
            />
            <path
              d="M107 78 L107 72 M112 79 L112 72 M117 78 L117 72"
              stroke="#DB772A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function CatMiniBadge() {
  return (
    <svg
      viewBox="0 0 40 36"
      className="h-6 w-7 shrink-0 drop-shadow-[0_2px_3px_rgba(168,28,86,0.28)]"
      aria-hidden="true"
    >
      <path
        d="M9 14 L7 4 L16 10 Z M31 14 L33 4 L24 10 Z"
        fill="#FFC074"
        stroke="#4A2530"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 12 L9 7 L14 10 Z M30 12 L31 7 L26 10 Z" fill="#FFD2E4" />
      <ellipse
        cx="20"
        cy="20"
        rx="14"
        ry="11.5"
        fill="#FFC074"
        stroke="#4A2530"
        strokeWidth="2"
      />
      <ellipse cx="20" cy="23.5" rx="8" ry="5.5" fill="#FFF8F0" />
      <path d="M20 9 L20 13 M16 10 L17 13 M24 10 L23 13" stroke="#DB772A" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="14.5" cy="19" r="2" fill="#4A2530" />
      <circle cx="15.2" cy="18.3" r="0.7" fill="#fff" />
      <path d="M23.5 19 Q25.5 17 27.5 19" fill="none" stroke="#4A2530" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="12" cy="22.5" rx="2.3" ry="1.4" fill="#FC5B9E" opacity="0.52" />
      <ellipse cx="28" cy="22.5" rx="2.3" ry="1.4" fill="#FC5B9E" opacity="0.52" />
      <path d="M18.6 22 L21.4 22 L20 23.8 Z" fill="#FC5B9E" />
      <path d="M17.5 24.8 Q20 26.8 22.5 24.8" fill="none" stroke="#4A2530" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CatStickerBadge() {
  return (
    <div
      className="relative grid h-[52px] w-[52px] shrink-0 rotate-[6deg] place-items-center rounded-full border-[2.5px] border-white bg-gradient-to-br from-[#fffaf5] via-[#fff2f7] to-[#ffe1ed] shadow-[0_5px_12px_rgba(168,28,86,0.24),inset_0_1px_2px_#ffffff] transition-transform duration-200 hover:rotate-[12deg] hover:scale-105"
      title="Pin Michistack"
      aria-hidden="true"
    >
      <Image
        src="/images/kawaii-orange-cat-wink-transparent.png"
        alt=""
        width={42}
        height={42}
        className="h-10 w-10 object-contain drop-shadow-[0_1px_2px_rgba(74,37,48,0.18)]"
        draggable={false}
      />
      <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-[var(--berry)] shadow-xs" />
    </div>
  );
}

export function CatPawFoot() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <svg viewBox="0 0 56 26" className="h-[20px] w-[44px] drop-shadow-[0_4px_4px_rgba(168,28,86,0.16)]">
        <path
          d="M6 0 L50 0 L50 11 C50 19.5 42 24.5 28 24.5 C14 24.5 6 19.5 6 11 Z"
          fill="#D44C85"
          stroke="#B5386E"
          strokeWidth="1.5"
        />
        <ellipse cx="28" cy="16" rx="8.5" ry="5.2" fill="#FFD3E5" opacity="0.9" />
        <circle cx="16.5" cy="11" r="3.2" fill="#FFD3E5" opacity="0.9" />
        <circle cx="24" cy="8.2" r="3" fill="#FFD3E5" opacity="0.9" />
        <circle cx="32" cy="8.2" r="3" fill="#FFD3E5" opacity="0.9" />
        <circle cx="39.5" cy="11" r="3.2" fill="#FFD3E5" opacity="0.9" />
      </svg>
    </div>
  );
}

export function VendingCoilSvg({ active = false }: { active?: boolean }) {
  return (
    <svg
      viewBox="0 0 68 18"
      className={`h-[14px] w-[54px] transition-transform duration-300 ${
        active ? "scale-105" : ""
      }`}
      aria-hidden="true"
    >
      <path
        d="M8 14 C8 5, 19 5, 19 11 C19 15, 13 15, 14 10 C15 4, 29 4, 29 11 C29 15, 23 15, 24 10 C25 4, 39 4, 39 11 C39 15, 33 15, 34 10 C35 4, 49 4, 49 11 C49 15, 43 15, 44 10 C45 4, 59 4, 60 13"
        fill="none"
        stroke={active ? "#FC5B9E" : "#B6939F"}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M8 13 C8 4, 19 4, 19 10 M24 9 C25 3, 39 3, 39 10 M44 9 C45 3, 59 3, 60 12"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProjectMiniArt({
  type,
  accentColor,
  className = "h-11 w-11",
}: {
  type: ProjectVisualType;
  accentColor: string;
  className?: string;
}) {
  switch (type) {
    case "math":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path d="M10 38V10M10 38H38" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M10 32L20 18L32 24L36 38H10V32Z"
            fill={accentColor}
            fillOpacity="0.16"
          />
          <path d="M10 18L36 30M16 38L28 12" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
          <circle cx="23" cy="24" r="3.4" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.4" />
        </svg>
      );
    case "tickets":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="10" width="32" height="10" rx="3.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.2" />
          <circle cx="14" cy="15" r="2" fill={accentColor} />
          <path d="M20 15H34" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="8" y="24" width="32" height="14" rx="4" fill={accentColor} fillOpacity="0.14" stroke={accentColor} strokeWidth="2.2" />
          <path d="M14 31L17.5 34L23.5 28" stroke={accentColor} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 31H34" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "social":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="11" y="12" width="20" height="26" rx="4.5" transform="rotate(-8 11 12)" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.2" />
          <rect x="18" y="10" width="20" height="26" rx="4.5" transform="rotate(6 18 10)" fill={accentColor} fillOpacity="0.15" stroke={accentColor} strokeWidth="2.2" />
          <path
            d="M27.5 18.5L29 21.5L32.3 22L29.9 24.3L30.5 27.5L27.5 26L24.5 27.5L25.1 24.3L22.7 22L26 21.5L27.5 18.5Z"
            fill={accentColor}
          />
        </svg>
      );
    case "news":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="10" width="32" height="28" rx="4.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.2" />
          <rect x="13" y="15" width="11" height="9" rx="2" fill={accentColor} fillOpacity="0.22" stroke={accentColor} strokeWidth="1.8" />
          <path d="M28 16.5H35M28 21.5H35M13 29H35M13 33.5H27" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "bakery":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 24C12 19 17 16 24 16C31 16 36 19 36 24V35C36 36.7 34.7 38 33 38H15C13.3 38 12 36.7 12 35V24Z"
            fill="#FFFFFF"
            stroke={accentColor}
            strokeWidth="2.2"
          />
          <path
            d="M12 24C14.5 27 17.5 27 20 24C22.5 27 25.5 27 28 24C30.5 27 33.5 27 36 24"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="12.5" r="3.2" fill={accentColor} />
          <path d="M24 9.5C24.5 7.5 26 6.5 28 6.5" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18 32H30" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>
      );
  }
}

export function PawPrintIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="6.5" cy="9.5" r="2.2" />
      <circle cx="10.2" cy="6.2" r="2.1" />
      <circle cx="14.2" cy="6.2" r="2.1" />
      <circle cx="17.8" cy="9.5" r="2.2" />
      <path d="M12 11c-3 0-5.5 2.2-5.5 4.8 0 1.8 1.4 3.2 3.2 3.2 1 0 1.7-.4 2.3-.4s1.3.4 2.3.4c1.8 0 3.2-1.4 3.2-3.2C17.5 13.2 15 11 12 11z" />
    </svg>
  );
}

export function GitHubBrandIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.75-.24.75-.53v-1.85c-3.06.66-3.71-1.48-3.71-1.48-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.69-1.47-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.15-5.02 5.42.39.34.74 1.01.74 2.04v3.02c0 .29.2.64.75.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}
