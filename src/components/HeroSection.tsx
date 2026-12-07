"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function HeroSection() {
  const [showHandle, setShowHandle] = useState(false);

  return (
    <section
      id="inicio"
      className="relative py-6 md:py-14 lg:py-18"
    >
      <div className="grid grid-cols-1 items-center gap-5 md:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        {/* Left: Name & Full Stack Title in balanced Rose-Mid & Matcha Palette */}
        <div className="order-last max-w-[740px] text-left lg:order-first">
          <h1 className="font-display text-[clamp(34px,9vw,48px)] font-bold leading-[1.06] tracking-[-0.03em] md:text-[clamp(44px,6.2vw,72px)] md:leading-[1.04]">
            <span className="text-[var(--rose-mid)]">Dariangel Tovar</span>
            <br />
            <span className="text-[var(--matcha-ink)]">
              Desarrolladora Full Stack
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7">
            <a
              href="#proyectos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[12px] bg-[var(--matcha-ink)] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(59,122,74,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#31683e]"
            >
              <span>Explorar proyectos</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right (Desktop) / Top Compact Centered (Mobile): Circular Portrait */}
        <div className="order-first flex justify-center lg:order-last lg:justify-end">
          <div className="flex flex-col items-center">
            <div className="relative flex h-[152px] w-[152px] items-center justify-center md:h-[364px] md:w-[364px] lg:h-[396px] lg:w-[396px]">
              {/* Soft Rose + Matcha Ambient Halo */}
              <div
                className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,203,225,0.48)_0%,rgba(181,255,195,0.3)_54%,transparent_72%)]"
                aria-hidden="true"
              />

              {/* Slow Gentle Orbiting Botanical Wreath Ring */}
              <svg
                viewBox="0 0 400 400"
                className="animate-avatar-orbit pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="182"
                  fill="none"
                  stroke="#73ba82"
                  strokeWidth="1.9"
                  strokeDasharray="9 11"
                  strokeLinecap="round"
                  opacity="0.82"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="158"
                  fill="none"
                  stroke="#f48fb6"
                  strokeWidth="1.3"
                  strokeDasharray="24 20"
                  strokeLinecap="round"
                  opacity="0.72"
                />

                {/* Flower 1 — Top (on r=182) */}
                <g transform="translate(200, 18)">
                  <circle cx="0" cy="-6" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="5.7" cy="-1.9" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="3.5" cy="4.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="-3.5" cy="4.8" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="-5.7" cy="-1.9" r="4.8" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="3.2" fill="#F5A65B" />
                </g>

                {/* Flower 2 — Bottom Left (on r=182) */}
                <g transform="translate(46, 296)">
                  <circle cx="0" cy="-5.6" r="4.5" fill="#F48FB6" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="5.3" cy="-1.7" r="4.5" fill="#F48FB6" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="3.3" cy="4.5" r="4.5" fill="#F48FB6" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="-3.3" cy="4.5" r="4.5" fill="#F48FB6" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="-5.3" cy="-1.7" r="4.5" fill="#F48FB6" stroke="#4A2B29" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="3" fill="#FFFDF9" />
                </g>

                {/* Flower 3 — Right (on r=182) */}
                <g transform="translate(378, 162)">
                  <circle cx="0" cy="-5.2" r="4.2" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.4" />
                  <circle cx="4.9" cy="-1.6" r="4.2" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.4" />
                  <circle cx="3" cy="4.2" r="4.2" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.4" />
                  <circle cx="-3" cy="4.2" r="4.2" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.4" />
                  <circle cx="-4.9" cy="-1.6" r="4.2" fill="#FFD6E7" stroke="#4A2B29" strokeWidth="1.4" />
                  <circle cx="0" cy="0" r="2.8" fill="#F5A65B" />
                </g>

                {/* Two dainty matcha leaves spaced cleanly on the outer ring */}
                <ellipse
                  cx="71"
                  cy="71"
                  rx="9.5"
                  ry="4.8"
                  fill="#92e1a1"
                  stroke="#4A2B29"
                  strokeWidth="1.6"
                  transform="rotate(-40 71 71)"
                />
                <ellipse
                  cx="329"
                  cy="329"
                  rx="9"
                  ry="4.5"
                  fill="#73ba82"
                  stroke="#4A2B29"
                  strokeWidth="1.6"
                  transform="rotate(-42 329 329)"
                />
              </svg>

              {/* Static Circular Portrait */}
              <div
                tabIndex={0}
                aria-label="Retrato de Dariangel Tovar"
                onMouseEnter={() => setShowHandle(true)}
                onMouseLeave={() => setShowHandle(false)}
                onFocus={() => setShowHandle(true)}
                onBlur={() => setShowHandle(false)}
                className="relative z-[2] h-[120px] w-[120px] cursor-pointer overflow-hidden rounded-full border-[3px] border-[var(--rose-soft)] bg-[#ffd6e7] shadow-[0_14px_30px_rgba(217,77,134,0.16)] ring-4 ring-white transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none md:h-[268px] md:w-[268px] lg:h-[294px] lg:w-[294px]"
              >
                <Image
                  src="/images/dariangel-avatar.png"
                  alt="Retrato de Dariangel Tovar"
                  fill
                  sizes="(max-width: 767px) 120px, (max-width: 1024px) 268px, 294px"
                  priority
                  className="rounded-full object-cover"
                />
              </div>
            </div>

            {/* Hidden Easter Egg positioned cleanly BELOW the entire animated frame */}
            <div className="mt-2.5 hidden h-6 items-center justify-center md:flex">
              <span
                aria-hidden={!showHandle}
                className={`font-mono-ui pointer-events-none text-[15px] font-bold tracking-[0.06em] text-[var(--rose-mid)] transition-all duration-300 sm:text-[16px] ${
                  showHandle
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1.5 opacity-0"
                }`}
              >
                Dari Dev
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
