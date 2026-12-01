"use client";

import { ArrowUpRight, Check, Copy, ExternalLink, X } from "lucide-react";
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

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (project) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="cozy-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
        }
      }}
    >
      {project && (
        <article className="cozy-dialog-card relative max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[24px] border border-[var(--border)] bg-[var(--background)] p-5 shadow-[0_24px_70px_rgba(45,27,34,0.3)] sm:p-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar detalles del proyecto"
            className="absolute top-3.5 right-3.5 z-[3] grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#efc7d5] bg-[var(--petal)]/85 text-[var(--berry-deep)] transition-all hover:rotate-6 hover:bg-[var(--petal)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Browser-style Case Study Preview Banner */}
          <div
            className="relative overflow-hidden rounded-[16px] border border-white/80 shadow-[inset_0_1px_4px_rgba(255,255,255,0.85)]"
            style={{ backgroundColor: project.color }}
          >
            {/* Minimalist window bar */}
            <div className="flex items-center justify-between border-b border-black/5 bg-white/55 px-3.5 py-2 backdrop-blur-[2px]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#fc5b9e]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffb969]/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#46fd68]/80" />
              </div>
              <span className="font-mono-ui rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-[var(--plum)]">
                {project.number} · SLOT {project.slotCode}
              </span>
              <span
                className={`font-mono-ui mr-8 rounded-full px-2.5 py-0.5 text-[9.5px] font-medium ${
                  project.status === "in-progress"
                    ? "bg-[#f4f0ff] text-[#5b35b5]"
                    : "bg-[#e7ffec] text-[var(--forest)]"
                }`}
              >
                {project.status === "in-progress" ? "En proceso" : "Completado"}
              </span>
            </div>

            {/* Visual Preview Stage */}
            <div className="relative grid h-[146px] place-items-center overflow-hidden sm:h-[168px]">
              {project.previewImage ? (
                <Image
                  src={project.previewImage}
                  alt={`Vista previa de ${project.name}`}
                  fill
                  className="object-cover"
                />
              ) : (
                <>
                  <span
                    className="pointer-events-none absolute h-[160px] w-[160px] rounded-full border border-white/60"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute h-[230px] w-[230px] rounded-full border border-white/45"
                    aria-hidden="true"
                  />
                  <div className="relative z-[1] flex items-center gap-4 rounded-[20px] border border-white/85 bg-white/85 px-5 py-3.5 shadow-[0_8px_22px_rgba(45,27,34,0.08)]">
                    <ProjectMiniArt
                      type={project.visualType}
                      accentColor={project.accentColor}
                      className="h-12 w-12"
                    />
                    <div className="text-left">
                      <span
                        className="font-display block text-[26px] font-bold leading-none tracking-[-0.04em]"
                        style={{ color: project.accentColor }}
                      >
                        {project.mark}
                      </span>
                      <span className="font-mono-ui mt-1 block text-[9.5px] uppercase tracking-[0.1em] text-[var(--muted-text)]">
                        {project.shortName}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Metadata Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
            <span className="font-mono-ui font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
              {project.category}
            </span>
            <span className="text-[var(--border)]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[var(--plum)]">
              {project.role}
            </span>
            <span className="text-[var(--border)]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-ui text-[var(--muted-text)]">
              {project.year}
            </span>
          </div>

          <h2
            id="project-dialog-title"
            className="font-display mt-1.5 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[32px]"
          >
            {project.name}
          </h2>

          <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--muted-text)]">
            {project.description}
          </p>

          {/* Key Highlights */}
          <div className="mt-4 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="font-mono-ui mb-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
              Aspectos clave
            </p>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[var(--plum)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--berry)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-ui rounded-full border border-[#eedce2] bg-[#fff3f8] px-3 py-1 text-[11px] font-medium text-[var(--plum)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Dual CTAs */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center justify-between rounded-[12px] bg-[var(--forest)] px-4 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(28,87,45,0.22)] transition-all hover:bg-[#236c38]"
              >
                <span>Ver demo en vivo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onContactClick();
                }}
                className="flex min-h-[46px] cursor-pointer items-center justify-between rounded-[12px] bg-[var(--forest)] px-4 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(28,87,45,0.22)] transition-all hover:bg-[#236c38]"
              >
                <span>Hablemos de este proyecto</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <a
              href={project.repoUrl ?? CONTACT_INFO.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-between rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[13px] font-bold text-[var(--plum)] transition-all hover:border-[var(--berry)] hover:bg-[var(--surface-tint)] hover:text-[var(--berry-deep)]"
            >
              <span className="inline-flex items-center gap-2">
                <GitHubBrandIcon className="h-4 w-4" />
                <span>{project.repoUrl ? "Ver código" : "Perfil GitHub"}</span>
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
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
      <article className="cozy-dialog-card relative max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[22px] border border-[#f0bed2] bg-gradient-to-br from-[#fffafc] via-[#fff0f6] to-[#fff7fa] p-5 shadow-[0_24px_64px_rgba(168,28,86,0.2),inset_0_0_0_4px_rgba(255,255,255,0.7)] sm:p-6">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar información de contacto"
          className="absolute top-3.5 right-3.5 z-[2] grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#efc7d5] bg-[var(--petal)]/75 text-[var(--berry-deep)] transition-all hover:rotate-6 hover:bg-[var(--petal)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="font-mono-ui mb-2 inline-flex rounded-full bg-[var(--petal)]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
          CONTACTO
        </p>

        <div className="mb-2 flex items-center gap-2.5">
          <h2
            id="contact-dialog-title"
            className="font-display text-[30px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
          >
            ¡Hablemos!
          </h2>
          <Image
            src="/images/kawaii-orange-cat-wink-transparent.png"
            alt=""
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_3px_5px_rgba(45,27,34,0.12)] sm:h-16 sm:w-16"
          />
        </div>

        <p className="mb-6 text-[15px] leading-relaxed text-[var(--muted-text)]">
          Elige el medio que te resulte más cómodo.
        </p>

        <div className="grid gap-3.5">
          {/* WhatsApp */}
          <div className="flex items-center gap-3 rounded-[16px] border border-[#f2bfd4] bg-[var(--petal)]/45 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--berry)]">
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir chat de WhatsApp al ${CONTACT_INFO.whatsappDisplay}`}
              className="group flex min-w-0 flex-1 flex-col items-start gap-1 text-[var(--plum)]"
            >
              <span className="text-[12px] font-medium text-[var(--muted-text)]">
                WhatsApp
              </span>
              <strong className="break-all text-[15px] font-bold text-[var(--plum)]">
                {CONTACT_INFO.whatsappDisplay}
              </strong>
              <span className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-[#77c986] bg-[var(--matcha)] px-3.5 text-[12px] font-bold text-[var(--forest)] transition-all group-hover:brightness-95">
                Abrir WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => copyValue(CONTACT_INFO.whatsappDisplay, "phone")}
              aria-label={copied === "phone" ? "Número copiado" : "Copiar número"}
              title="Copiar número"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[11px] border border-[#e7acc4] bg-white text-[var(--berry-deep)] transition-all hover:border-[var(--berry)] hover:bg-[#fff8fb] active:scale-95"
            >
              {copied === "phone" ? (
                <Check className="h-4 w-4 text-[var(--forest)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied === "phone" ? "Número copiado al portapapeles." : ""}
              </span>
            </button>
          </div>

          {/* Gmail */}
          <div className="flex items-center gap-3 rounded-[16px] border border-[#f2bfd4] bg-[var(--petal)]/45 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--berry)]">
            <a
              href={CONTACT_INFO.gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Redactar correo para ${CONTACT_INFO.email} en Gmail`}
              className="group flex min-w-0 flex-1 flex-col items-start gap-1 text-[var(--plum)]"
            >
              <span className="text-[12px] font-medium text-[var(--muted-text)]">
                Correo electrónico
              </span>
              <strong className="break-all text-[15px] font-bold text-[var(--plum)]">
                {CONTACT_INFO.email}
              </strong>
              <span className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-[#96164b] bg-[var(--berry-deep)] px-3.5 text-[12px] font-bold text-white transition-all group-hover:bg-[var(--berry)]">
                Abrir en Gmail
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => copyValue(CONTACT_INFO.email, "email")}
              aria-label={copied === "email" ? "Correo copiado" : "Copiar correo"}
              title="Copiar correo"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[11px] border border-[#e7acc4] bg-white text-[var(--berry-deep)] transition-all hover:border-[var(--berry)] hover:bg-[#fff8fb] active:scale-95"
            >
              {copied === "email" ? (
                <Check className="h-4 w-4 text-[var(--forest)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied === "email" ? "Correo copiado al portapapeles." : ""}
              </span>
            </button>
          </div>

          {/* GitHub */}
          <a
            href={CONTACT_INFO.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-[16px] border border-[#eedce2] bg-white/85 px-4 py-3 text-[var(--plum)] transition-all hover:-translate-y-0.5 hover:border-[var(--berry)]"
          >
            <span className="inline-flex items-center gap-2.5">
              <GitHubBrandIcon className="h-5 w-5 text-[var(--plum)]" />
              <span>
                <span className="block text-[11px] font-medium text-[var(--muted-text)]">
                  GitHub
                </span>
                <strong className="text-[14px] font-bold text-[var(--plum)]">
                  {CONTACT_INFO.githubHandle}
                </strong>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-[var(--berry-deep)]" aria-hidden="true" />
          </a>
        </div>
      </article>
    </dialog>
  );
}
