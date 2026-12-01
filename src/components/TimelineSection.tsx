import { GraduationCap } from "lucide-react";
import { EDUCATION_MILESTONES } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section
      id="formacion"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="timeline-title"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
            04 / formación y enfoque
          </p>
          <h2
            id="timeline-title"
            className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
          >
            Formación y enfoque
          </h2>
        </div>

        <span className="font-mono-ui inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[10.5px] font-medium text-[var(--muted-text)]">
          <GraduationCap className="h-3.5 w-3.5 text-[var(--berry-deep)]" aria-hidden="true" />
          Etapa universitaria · Aprendizaje activo
        </span>
      </div>

      {/* Editorial Vertical Timeline */}
      <ol className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[2px] before:bg-gradient-to-b before:from-[var(--berry)] before:via-[var(--matcha)] before:to-[var(--border)]">
        {EDUCATION_MILESTONES.map((item, idx) => (
          <li key={item.title} className="relative">
            {/* Timeline Marker */}
            <span
              className={`absolute top-6 -left-6 grid h-4 w-4 place-items-center rounded-full border-2 border-[var(--background)] shadow-xs ${
                idx === 0
                  ? "bg-[var(--berry)]"
                  : idx === 1
                    ? "bg-[var(--forest)]"
                    : "bg-[var(--blush)]"
              }`}
              aria-hidden="true"
            />

            <article className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_8px_22px_rgba(45,27,34,0.04)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
                    {item.period}
                  </span>
                  <span className="text-[var(--border)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[12px] font-semibold text-[var(--muted-text)]">
                    {item.context}
                  </span>
                </div>

                <span className="font-mono-ui rounded-full border border-[var(--matcha)] bg-[#ecffef] px-2.5 py-0.5 text-[10px] font-medium text-[var(--forest)]">
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="font-display mt-2 text-[22px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                {item.title}
              </h3>

              <p className="mt-2 max-w-[780px] text-[14.5px] leading-[1.75] text-[var(--muted-text)]">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.points.map((point) => (
                  <span
                    key={point}
                    className="font-mono-ui rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[10.5px] font-medium text-[var(--plum)]"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
