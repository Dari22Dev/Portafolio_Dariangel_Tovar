"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import type { ProjectVisualType } from "@/data/portfolio";

export type CatMood = "idle" | "selected" | "dispensing";

export function PeekingTabbyCat({ mood = "idle" }: { mood?: CatMood }) {
  const isDispensing = mood === "dispensing";

  return (
    <div
      className={`pointer-events-none relative mx-auto w-[114px] select-none sm:w-[130px] ${
        isDispensing ? "animate-cat-hop" : "animate-cat-breathe"
      }`}
      aria-hidden="true"
    >
      {/* Cute "¡Miau!" speech bubble + hearts when dispensing a project */}
      {isDispensing && (
        <>
          <div className="intro-bubble-pop absolute -top-2 -right-[62px] z-[5] rounded-full border-2 border-[var(--rose-mid)] bg-[#FFFDF9] px-2.5 py-0.5 text-[11px] font-extrabold tracking-[0.02em] text-[var(--rose-mid)] shadow-[0_6px_14px_rgba(217,77,134,0.22)] sm:-right-[70px] sm:px-3 sm:text-[12px]">
            Meow!
          </div>
          <Heart className="animate-heart-float absolute top-1 -left-3 h-3.5 w-3.5 fill-[var(--rose-mid)] text-[var(--rose-mid)]" />
          <Heart
            className="animate-heart-float absolute -top-2 left-2 h-3 w-3 fill-[var(--rose-soft)] text-[var(--rose-soft)]"
            style={{ animationDelay: "110ms" }}
          />
        </>
      )}

      {/* Pre-mounted normal & winking sprites for instant zero-flicker wink */}
      <div className="relative aspect-[520/419] w-full">
        <Image
          src="/images/peeking-orange-cat.png"
          alt=""
          fill
          sizes="130px"
          draggable={false}
          className={`object-contain drop-shadow-[0_5px_10px_rgba(217,77,134,0.18)] transition-opacity duration-150 ${
            isDispensing ? "opacity-0" : "opacity-100"
          }`}
        />
        <Image
          src="/images/peeking-orange-cat-wink.png"
          alt=""
          fill
          sizes="130px"
          draggable={false}
          className={`object-contain drop-shadow-[0_5px_10px_rgba(217,77,134,0.22)] transition-opacity duration-150 ${
            isDispensing ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}

export function CatPawFoot() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <svg
        viewBox="0 0 56 28"
        className="h-[20px] w-[46px] drop-shadow-[0_4px_4px_rgba(74,43,41,0.14)]"
      >
        <path
          d="M5 1 L51 1 L51 12 C51 20.5 42.5 25.5 28 25.5 C13.5 25.5 5 20.5 5 12 Z"
          fill="#EFA4BE"
          stroke="#4A2B29"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <ellipse cx="28" cy="17" rx="8.5" ry="5" fill="#FFF6EB" opacity="0.96" />
        <circle cx="16.5" cy="11.5" r="3.1" fill="#FFF6EB" opacity="0.96" />
        <circle cx="24" cy="8.8" r="2.9" fill="#FFF6EB" opacity="0.96" />
        <circle cx="32" cy="8.8" r="2.9" fill="#FFF6EB" opacity="0.96" />
        <circle cx="39.5" cy="11.5" r="3.1" fill="#FFF6EB" opacity="0.96" />
      </svg>
    </div>
  );
}

export function VendingCoilSvg({ active = false }: { active?: boolean }) {
  return (
    <svg
      viewBox="0 0 68 18"
      className={`h-[11px] w-[44px] transition-transform duration-300 ${
        active ? "scale-105" : ""
      }`}
      aria-hidden="true"
    >
      <path
        d="M8 14 C8 5, 19 5, 19 11 C19 15, 13 15, 14 10 C15 4, 29 4, 29 11 C29 15, 23 15, 24 10 C25 4, 39 4, 39 11 C39 15, 33 15, 34 10 C35 4, 49 4, 49 11 C49 15, 43 15, 44 10 C45 4, 59 4, 60 13"
        fill="none"
        stroke={active ? "#D94D86" : "#BFA0AE"}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M8 13 C8 4, 19 4, 19 10 M24 9 C25 3, 39 3, 39 10 M44 9 C45 3, 59 3, 60 12"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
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
