"use client";

import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Smartphone,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CONTACT_INFO, type ProjectItem } from "@/data/portfolio";
import { GitHubBrandIcon, ProjectMiniArt } from "./KawaiiCatArt";

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick: () => void;
}

export function ProjectDialog({
  project,
  onClose,
  onContactClick,
}: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSlideIdx(0);
    const el = dialogRef.current;
    if (!el) return;
    if (project) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [project]);

  const screenshots = project?.screenshots ?? [];
  const hasCarousel = screenshots.length > 0;

  useEffect(() => {
    if (!project || !hasCarousel) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        setSlideIdx((prev) => (prev + 1) % screenshots.length);
      } else if (e.key === "ArrowLeft") {
        setSlideIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasCarousel, project, screenshots.length]);

  const currentShot = hasCarousel
    ? screenshots[slideIdx % screenshots.length]
    : null;

  return (
    <dialog
      ref={dialogRef}
      className="cozy-dialog cozy-dialog-wide"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
        }
      }}
    >
      {project && (
        <article className="cozy-dialog-card relative flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--background)] shadow-[0_24px_70px_rgba(45,27,34,0.3)]">
          {/* Clean Dedicated Header Bar — X button properly aligned, never overlapping content */}
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/85 px-5 py-3.5 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
              <span className="font-mono-ui rounded-full bg-[var(--surface-tint)] px-2 py-0.5 font-semibold text-[var(--berry-deep)]">
                {project.number}
              </span>
              <span className="font-mono-ui font-medium uppercase tracking-[0.11em] text-[var(--berry-deep)]">
                {project.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar detalles del proyecto"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#efc7d5] bg-[var(--petal)]/85 text-[var(--berry-deep)] transition-all hover:rotate-90 hover:bg-[var(--petal)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          {/* Responsive Body: Wide 2-Column Landscape on Desktop (Zero Scroll!), Stacked on Mobile */}
          <div className="overflow-y-auto p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-7">
              {/* LEFT COLUMN: Visual Showcase / Carousel */}
              <div>
                {hasCarousel && currentShot && project.platform === "mobile" ? (
                  (() => {
                    const isPurpleTheme = project.visualType === "news";
                    return (
                      <div
                        className={`relative overflow-hidden rounded-[18px] border px-4 py-4 ${
                          isPurpleTheme
                            ? "border-[#DDD6FE] bg-gradient-to-b from-[#FAF8FF] via-[#F3EEFF] to-[#EDE9FE]"
                            : "border-[#eeddb4] bg-gradient-to-b from-[#fffaf0] via-[#fff6db] to-[#fef1c7]"
                        }`}
                        onTouchStart={(e) => {
                          touchStartX.current = e.touches[0]?.clientX ?? null;
                        }}
                        onTouchEnd={(e) => {
                          if (touchStartX.current === null) return;
                          const delta =
                            (e.changedTouches[0]?.clientX ?? touchStartX.current) -
                            touchStartX.current;
                          if (Math.abs(delta) > 40) {
                            setSlideIdx((prev) =>
                              delta < 0
                                ? (prev + 1) % screenshots.length
                                : (prev - 1 + screenshots.length) % screenshots.length
                            );
                          }
                          touchStartX.current = null;
                        }}
                      >
                        <div className="mb-3 flex items-center justify-between text-[10.5px]">
                          <span
                            className={`font-mono-ui inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.1em] ${
                              isPurpleTheme ? "text-[#5B21B6]" : "text-[#7a5200]"
                            }`}
                          >
                            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                            Vista móvil
                          </span>
                          <span
                            className={`font-mono-ui ${
                              isPurpleTheme ? "text-[#5B21B6]/80" : "text-[#7a5200]/80"
                            }`}
                          >
                            {slideIdx + 1} / {screenshots.length}
                          </span>
                        </div>

                        <div className="flex items-center justify-center gap-3 sm:gap-5">
                          <button
                            type="button"
                            onClick={() =>
                              setSlideIdx(
                                (prev) => (prev - 1 + screenshots.length) % screenshots.length
                              )
                            }
                            aria-label="Captura anterior"
                            className={`grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border bg-white/95 text-[var(--plum)] shadow-xs transition-all hover:scale-105 hover:bg-white ${
                              isPurpleTheme ? "border-[#DDD6FE]" : "border-[#e6d09c]"
                            }`}
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          </button>

                          {/* Smartphone Mockup Frame */}
                          <div className="relative h-[320px] w-[162px] shrink-0 overflow-hidden rounded-[26px] border-[6px] border-[#25181e] bg-white shadow-[0_14px_30px_rgba(45,27,34,0.22)] sm:h-[360px] sm:w-[182px]">
                            <span
                              className="pointer-events-none absolute top-1.5 left-1/2 z-[2] h-1.5 w-11 -translate-x-1/2 rounded-full bg-[#25181e]/20"
                              aria-hidden="true"
                            />
                            <Image
                              key={currentShot.src}
                              src={currentShot.src}
                              alt={`${project.name} — ${currentShot.caption}`}
                              fill
                              sizes="(max-width: 640px) 162px, 182px"
                              className="object-cover object-top"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setSlideIdx((prev) => (prev + 1) % screenshots.length)
                            }
                            aria-label="Siguiente captura"
                            className={`grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border bg-white/95 text-[var(--plum)] shadow-xs transition-all hover:scale-105 hover:bg-white ${
                              isPurpleTheme ? "border-[#DDD6FE]" : "border-[#e6d09c]"
                            }`}
                          >
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p
                          className={`mt-3 text-center text-[12px] font-medium ${
                            isPurpleTheme ? "text-[#4C1D95]" : "text-[#5e4209]"
                          }`}
                        >
                          {currentShot.caption}
                        </p>
                        <div className="mt-2 flex items-center justify-center gap-1.5">
                          {screenshots.map((shot, idx) => (
                            <button
                              key={shot.src}
                              type="button"
                              onClick={() => setSlideIdx(idx)}
                              aria-label={`Ver captura ${idx + 1}: ${shot.caption}`}
                              aria-current={idx === slideIdx ? "true" : undefined}
                              className={`h-2 cursor-pointer rounded-full transition-all ${
                                idx === slideIdx
                                  ? isPurpleTheme
                                    ? "w-5 bg-[#7C3AED]"
                                    : "w-5 bg-[#b87b00]"
                                  : isPurpleTheme
                                    ? "w-2 bg-[#C4B5FD] hover:bg-[#A78BFA]"
                                    : "w-2 bg-[#d9bf82] hover:bg-[#c9a85d]"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })()
                ) : hasCarousel && currentShot ? (
                  <div
                    className="relative overflow-hidden rounded-[18px] border border-[#cde6d0] bg-gradient-to-b from-[#f5fff7] to-[#eefaf0] px-3.5 py-3.5 sm:px-4 sm:py-4"
                    onTouchStart={(e) => {
                      touchStartX.current = e.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      if (touchStartX.current === null) return;
                      const delta =
                        (e.changedTouches[0]?.clientX ?? touchStartX.current) -
                        touchStartX.current;
                      if (Math.abs(delta) > 40) {
                        setSlideIdx((prev) =>
                          delta < 0
                            ? (prev + 1) % screenshots.length
                            : (prev - 1 + screenshots.length) % screenshots.length
                        );
                      }
                      touchStartX.current = null;
                    }}
                  >
                    {/* Browser Header Bar */}
                    <div className="mb-2.5 flex items-center justify-between text-[10.5px]">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#f784b4]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ffe4a8]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#92e1a1]" />
                      </div>
                      <span className="font-mono-ui font-medium text-[var(--forest)]">
                        {slideIdx + 1} / {screenshots.length}
                      </span>
                    </div>

                    {/* Desktop Screenshot Frame + Prev/Next Controls */}
                    <div className="relative overflow-hidden rounded-[12px] border border-[#dceadd] bg-white shadow-[0_8px_22px_rgba(28,87,45,0.08)]">
                      <div className="relative aspect-[16/10] w-full bg-white">
                        <Image
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={`${project.name} — ${currentShot.caption}`}
                          fill
                          sizes="(max-width: 1024px) 92vw, 490px"
                          className="object-contain p-1"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (prev) => (prev - 1 + screenshots.length) % screenshots.length
                          )
                        }
                        aria-label="Captura anterior"
                        className="absolute top-1/2 left-2.5 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d6e8d9] bg-white/95 text-[var(--plum)] shadow-sm transition-all hover:scale-105 hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev + 1) % screenshots.length)
                        }
                        aria-label="Siguiente captura"
                        className="absolute top-1/2 right-2.5 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d6e8d9] bg-white/95 text-[var(--plum)] shadow-sm transition-all hover:scale-105 hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-3 text-center text-[12px] font-medium text-[var(--forest)]">
                      {currentShot.caption}
                    </p>
                    <div className="mt-2 flex items-center justify-center gap-1.5">
                      {screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`Ver captura ${idx + 1}: ${shot.caption}`}
                          aria-current={idx === slideIdx ? "true" : undefined}
                          className={`h-2 cursor-pointer rounded-full transition-all ${
                            idx === slideIdx
                              ? "w-5 bg-[var(--forest)]"
                              : "w-2 bg-[#b7d9be] hover:bg-[var(--matcha)]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="relative overflow-hidden rounded-[18px] border border-white/80"
                    style={{ backgroundColor: project.color }}
                  >
                    <div className="flex items-center justify-between border-b border-black/5 bg-white/55 px-4 py-2.5 backdrop-blur-[2px]">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#e58bb0]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#f0c078]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#8ec99a]" />
                      </div>
                      <span className="font-mono-ui text-[10px] font-medium text-[var(--plum)]">
                        {project.number} ·{" "}
                        {project.status === "in-progress" ? "En proceso" : "Completado"}
                      </span>
                    </div>

                    <div className="relative grid h-[220px] place-items-center overflow-hidden sm:h-[260px]">
                      {project.previewImage ? (
                        <Image
                          src={project.previewImage}
                          alt={`Vista previa de ${project.name}`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="relative z-[1] flex items-center gap-4 rounded-[20px] border border-white/90 bg-white/90 px-6 py-4 shadow-[0_10px_26px_rgba(45,27,34,0.09)]">
                          {project.iconImage ? (
                            <Image
                              src={project.iconImage}
                              alt={`Logo de ${project.name}`}
                              width={56}
                              height={56}
                              className="h-14 w-14 rounded-[14px] object-cover shadow-xs"
                            />
                          ) : (
                            <ProjectMiniArt
                              type={project.visualType}
                              accentColor={project.accentColor}
                              className="h-12 w-12"
                            />
                          )}
                          <div className="text-left">
                            <span
                              className="font-display block text-[24px] font-bold leading-none tracking-[-0.03em]"
                              style={{ color: project.accentColor }}
                            >
                              {project.shortName}
                            </span>
                            <span className="font-mono-ui mt-1.5 block text-[10px] uppercase tracking-[0.1em] text-[var(--muted-text)]">
                              {project.status === "in-progress"
                                ? "En desarrollo activo"
                                : project.category}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: Concise Editorial Info + CTAs (fits cleanly without scrolling on desktop) */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    {project.iconImage && (
                      <Image
                        src={project.iconImage}
                        alt={`Ícono de ${project.name}`}
                        width={46}
                        height={46}
                        className="h-[46px] w-[46px] shrink-0 rounded-[13px] border border-[var(--border)] object-cover shadow-xs"
                      />
                    )}
                    <h2
                      id="project-dialog-title"
                      className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[28px]"
                    >
                      {project.name}
                    </h2>
                  </div>

                  <p className="mt-2.5 text-justify text-[13.5px] leading-[1.65] text-[var(--muted-text)] sm:text-[14px]">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-3.5 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3.5">
                    <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
                      Aspectos clave
                    </p>
                    <ul className="space-y-1.5 text-[12.5px] leading-snug text-[var(--plum)] sm:text-[13px]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--berry)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-ui rounded-md border border-[var(--border)] bg-[var(--surface-tint)] px-2.5 py-1 text-[11px] font-medium text-[var(--plum)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTAs — sized cleanly to text & centered */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {project.liveUrl ? (
                    <>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-[var(--forest)] px-5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(28,87,45,0.22)] transition-all hover:bg-[#236c38]"
                      >
                        <span>Ver demo en vivo</span>
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href={project.repoUrl ?? CONTACT_INFO.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-5 text-[13px] font-bold text-[var(--plum)] transition-all hover:border-[var(--berry)] hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
                      >
                        <GitHubBrandIcon className="h-4 w-4 shrink-0" />
                        <span>Repositorio</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        dialogRef.current?.close();
                        onContactClick();
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-[var(--forest)] px-5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(28,87,45,0.22)] transition-all hover:bg-[#236c38]"
                    >
                      <span>Hablemos de este proyecto</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
}

interface ContactDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ContactDialog({ open, onClose }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyValue(value: string, key: "phone" | "email") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setCopied((curr) => (curr === key ? null : curr));
        timeoutRef.current = null;
      }, 1800);
    } catch {
      setCopied(null);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="contact-dialog"
      className="cozy-dialog"
      aria-labelledby="contact-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
        }
      }}
    >
      <article className="cozy-dialog-card relative max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[22px] border border-[#f0d0de] bg-[var(--background)] p-5 shadow-[0_24px_64px_rgba(74,43,41,0.2)] sm:p-6">
        {/* Clean Header Row with aligned Close Button */}
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="font-mono-ui inline-flex rounded-full border border-[#cde6d0] bg-[#eef9f0] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--matcha-ink)]">
            CONTACTO
          </p>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar información de contacto"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#f2cadb] bg-[#fff2f7] text-[var(--rose-mid)] transition-all hover:rotate-90 hover:bg-[#ffe4ef]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mb-2 flex items-center gap-2.5">
          <h2
            id="contact-dialog-title"
            className="font-display text-[30px] font-bold leading-tight tracking-[-0.02em] text-[var(--rose-mid)] sm:text-[36px]"
          >
            ¡Hablemos!
          </h2>
          <Image
            src="/images/kawaii-orange-cat-wink-transparent.png"
            alt=""
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_3px_5px_rgba(74,43,41,0.12)] sm:h-16 sm:w-16"
          />
        </div>

        <p className="mb-6 text-[15px] leading-relaxed text-[var(--muted-text)]">
          Elige el medio que te resulte más cómodo.
        </p>

        <div className="grid gap-3.5">
          {/* WhatsApp */}
          <div className="flex items-center gap-3 rounded-[16px] border border-[#cde6d0] bg-[#f4fbf5] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--matcha-ink)]">
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir chat de WhatsApp al ${CONTACT_INFO.whatsappDisplay}`}
              className="group flex min-w-0 flex-1 flex-col items-start gap-1 text-[var(--plum)]"
            >
              <span className="text-[12px] font-semibold text-[var(--matcha-ink)]">
                WhatsApp
              </span>
              <strong className="break-all text-[15px] font-bold text-[var(--plum)]">
                {CONTACT_INFO.whatsappDisplay}
              </strong>
              <span className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] bg-[var(--matcha-ink)] px-3.5 text-[12px] font-bold text-white shadow-[0_4px_12px_rgba(59,122,74,0.2)] transition-all group-hover:bg-[#31683e]">
                Abrir WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => copyValue(CONTACT_INFO.whatsappDisplay, "phone")}
              aria-label={copied === "phone" ? "Número copiado" : "Copiar número"}
              title="Copiar número"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[11px] border border-[#cde6d0] bg-white text-[var(--matcha-ink)] transition-all hover:border-[var(--matcha-ink)] hover:bg-[#eef9f0] active:scale-95"
            >
              {copied === "phone" ? (
                <Check className="h-4 w-4 text-[var(--matcha-ink)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied === "phone" ? "Número copiado al portapapeles." : ""}
              </span>
            </button>
          </div>

          {/* Gmail */}
          <div className="flex items-center gap-3 rounded-[16px] border border-[#f2d3e0] bg-[#fff5f9] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--rose-mid)]">
            <a
              href={CONTACT_INFO.gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Redactar correo para ${CONTACT_INFO.email} en Gmail`}
              className="group flex min-w-0 flex-1 flex-col items-start gap-1 text-[var(--plum)]"
            >
              <span className="text-[12px] font-semibold text-[var(--rose-mid)]">
                Correo electrónico
              </span>
              <strong className="break-all text-[15px] font-bold text-[var(--plum)]">
                {CONTACT_INFO.email}
              </strong>
              <span className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] bg-[var(--rose-mid)] px-3.5 text-[12px] font-bold text-white shadow-[0_4px_12px_rgba(217,77,134,0.2)] transition-all group-hover:bg-[#c33e75]">
                Abrir en Gmail
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => copyValue(CONTACT_INFO.email, "email")}
              aria-label={copied === "email" ? "Correo copiado" : "Copiar correo"}
              title="Copiar correo"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[11px] border border-[#f2d3e0] bg-white text-[var(--rose-mid)] transition-all hover:border-[var(--rose-mid)] hover:bg-[#fff0f6] active:scale-95"
            >
              {copied === "email" ? (
                <Check className="h-4 w-4 text-[var(--matcha-ink)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied === "email" ? "Correo copiado al portapapeles." : ""}
              </span>
            </button>
          </div>
        </div>
      </article>
    </dialog>
  );
}
