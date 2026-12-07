import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO, EDUCATION_MILESTONES } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section
      id="formacion"
      className="scroll-mt-24 border-t border-[var(--border)] py-10 sm:py-12"
      aria-labelledby="timeline-title"
    >
      <h2
        id="timeline-title"
        className="font-display mb-6 text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--rose-mid)] sm:text-[36px]"
      >
        Formación
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {EDUCATION_MILESTONES.map((item, idx) => {
          const isMatcha = idx === 0;
          return (
            <article
              key={item.title}
              className={`rounded-[16px] border bg-[var(--surface)] p-4 text-left shadow-[0_4px_14px_rgba(45,27,34,0.03)] sm:p-5 ${
                isMatcha ? "border-[#dcead9]" : "border-[#f2d8e3]"
              }`}
            >
              <span
                className={`font-mono-ui inline-block text-[11px] font-semibold uppercase tracking-[0.1em] ${
                  isMatcha ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                }`}
              >
                {item.badge}
              </span>

              <h3
                className={`font-display mt-1.5 text-[20px] font-bold leading-snug tracking-[-0.015em] ${
                  isMatcha ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                }`}
              >
                {item.title}
              </h3>

              <p className="mt-1.5 text-left text-[13.5px] leading-relaxed text-[var(--muted-text)]">
                {item.certificateUrl ? (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--plum)] underline decoration-[var(--rose-soft)] underline-offset-4 transition-colors hover:text-[var(--rose-mid)]"
                  >
                    <span>{item.description}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  item.description
                )}
              </p>
            </article>
          );
        })}
      </div>

      <p className="font-mono-ui mt-5 text-left text-[12px] text-[var(--muted-text)]">
        3 proyectos completados · 2 en desarrollo ·{" "}
        <a
          href={CONTACT_INFO.githubHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[var(--matcha-ink)] underline decoration-[var(--matcha-mid)] underline-offset-4 transition-colors hover:text-[var(--rose-mid)]"
        >
          GitHub
        </a>
      </p>
    </section>
  );
}
