import { CAPABILITIES } from "@/data/portfolio";

export function AboutCapabilitiesSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-[var(--border)] py-10 sm:py-12"
      aria-labelledby="about-title"
    >
      <h2
        id="about-title"
        className="font-display mb-4 text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--rose-mid)] sm:text-[36px]"
      >
        Sobre mí
      </h2>
      <p className="max-w-[820px] text-left text-[15.5px] leading-[1.85] text-[var(--muted-text)] sm:text-[16px]">
        Soy estudiante de Licenciatura en Informática y me oriento al
        desarrollo full stack, con un gran interés por el UI/UX y el diseño de
        interfaces. Actualmente estoy consolidando mi experiencia práctica a
        través de proyectos académicos y personales, enfocándome en construir
        aplicaciones organizadas, funcionales y fáciles de usar. Me gusta
        abordar cada desarrollo con orden, atención al detalle visual y
        disposición para seguir aprendiendo en cada etapa.
      </p>

      {/* Compact 3-Column Capabilities Strip (No Bullets, WCAG AA Contrast) */}
      <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-5 md:grid-cols-3 md:gap-6">
        {CAPABILITIES.map((cap, idx) => {
          const isMatcha = idx !== 1;
          return (
            <article
              key={cap.id}
              className="group relative border-l-2 border-transparent py-2 pl-3 text-left transition-colors hover:border-current"
              style={{
                color: isMatcha ? "var(--matcha-ink)" : "var(--rose-mid)",
              }}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-ui text-[12px] font-bold tracking-[0.06em]">
                  {cap.index}
                </span>
                <h3 className="font-display text-[19px] font-bold leading-snug tracking-[-0.015em]">
                  {cap.title}
                </h3>
              </div>
              <p className="mt-1.5 text-left text-[13.5px] leading-relaxed text-[var(--muted-text)]">
                {cap.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
