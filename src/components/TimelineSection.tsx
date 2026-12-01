import { EDUCATION_MILESTONES } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section
      id="formacion"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="timeline-title"
    >
      <div className="mb-8">
        <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--forest)]">
          04 · camino académico
        </p>
        <h2
          id="timeline-title"
          className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
        >
          Formación y enfoque
        </h2>
      </div>

      {/* Editorial Vertical Timeline with Matcha & Forest Palette */}
      <ol className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[2px] before:bg-gradient-to-b before:from-[var(--forest)] before:via-[var(--matcha)] before:to-[var(--petal)]">
        {EDUCATION_MILESTONES.map((item, idx) => (
          <li key={item.title} className="relative">
            <span
              className={`absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--background)] ${
                idx === 2 ? "bg-[var(--blush)]" : "bg-[var(--forest)]"
              }`}
              aria-hidden="true"
            />

            <article className="rounded-[18px] border border-[#dcead9] bg-[var(--surface)] p-5 shadow-[0_6px_18px_rgba(28,87,45,0.03)] sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                <span className="font-mono-ui font-medium uppercase tracking-[0.12em] text-[var(--forest)]">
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
                <span className="font-mono-ui text-[10.5px] text-[var(--berry-deep)]">
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="font-display mt-2 text-[22px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                {item.title}
              </h3>

              <p className="mt-2 max-w-[780px] text-justify text-[14.5px] leading-[1.75] text-[var(--muted-text)]">
                {item.description}
              </p>

              <p className="font-mono-ui mt-4 text-[10.5px] text-[var(--forest)]">
                {item.points.join(" · ")}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
