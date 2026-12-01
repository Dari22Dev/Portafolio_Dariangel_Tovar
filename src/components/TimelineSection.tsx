import { EDUCATION_MILESTONES } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section
      id="formacion"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="timeline-title"
    >
      <div className="mb-8">
        <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
          04 · camino académico
        </p>
        <h2
          id="timeline-title"
          className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
        >
          Formación y enfoque
        </h2>
      </div>

      {/* Editorial Vertical Timeline (Clean, no green AI pills) */}
      <ol className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[2px] before:bg-gradient-to-b before:from-[#e5a8c0] before:via-[#c9dfc9] before:to-[var(--border)]">
        {EDUCATION_MILESTONES.map((item, idx) => (
          <li key={item.title} className="relative">
            <span
              className={`absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--background)] ${
                idx === 1 ? "bg-[#6ea87a]" : "bg-[#d8729b]"
              }`}
              aria-hidden="true"
            />

            <article className="rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                <span className="font-mono-ui font-medium uppercase tracking-[0.12em] text-[var(--berry-deep)]">
                  {item.period}
                </span>
                <span className="text-[var(--border)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[var(--muted-text)]">
                  {item.context}
                </span>
                <span className="text-[var(--border)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono-ui text-[10.5px] text-[#356342]">
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="font-display mt-2 text-[22px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                {item.title}
              </h3>

              <p className="mt-2 max-w-[780px] text-[14.5px] leading-[1.75] text-[var(--muted-text)]">
                {item.description}
              </p>

              <p className="font-mono-ui mt-4 text-[10.5px] text-[var(--muted-text)]">
                {item.points.join(" · ")}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
