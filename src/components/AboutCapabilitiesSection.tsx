import { CAPABILITIES } from "@/data/portfolio";

export function AboutCapabilitiesSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-14"
      aria-labelledby="about-title"
    >
      <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--matcha-ink)]">
        01 · perfil
      </p>
      <h2
        id="about-title"
        className="font-display mb-4 text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--rose-mid)] sm:text-[36px]"
      >
        Sobre mí
      </h2>
      <p className="max-w-[820px] text-justify text-[15.5px] leading-[1.85] text-[var(--muted-text)] sm:text-[16px]">
        Soy estudiante de Licenciatura en Informática y me oriento al
        desarrollo full stack, con un gran interés por el UI/UX y el diseño de
        interfaces. Actualmente estoy consolidando mi experiencia práctica a
        través de proyectos académicos y personales, enfocándome en construir
        aplicaciones organizadas, funcionales y fáciles de usar. Me gusta
        abordar cada desarrollo con orden, atención al detalle visual y
        disposición para seguir aprendiendo en cada etapa.
      </p>

      {/* Borderless Editorial Split-Row Prototype (Airy, No Boxy Squares) */}
      <div className="mt-10 border-t border-[var(--border)]">
        {CAPABILITIES.map((cap, idx) => {
          const isMatcha = idx !== 1;
          return (
            <article
              key={cap.id}
              className="group relative grid grid-cols-1 gap-4 border-b border-[var(--border)] py-6 pl-3 transition-colors duration-200 hover:bg-[#fff6fa]/65 sm:py-7 sm:pl-4 md:grid-cols-[0.95fr_1.45fr_0.85fr] md:items-start md:gap-8"
            >
              {/* Subtle left indicator bar on hover */}
              <span
                className={`absolute top-4 bottom-4 left-0 w-[3px] rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
                  isMatcha ? "bg-[var(--matcha-ink)]" : "bg-[var(--rose-mid)]"
                }`}
                aria-hidden="true"
              />

              {/* Column 1: Numeral + Title */}
              <div className="flex items-baseline gap-3">
                <span
                  className={`font-display text-[22px] font-bold leading-none ${
                    isMatcha ? "text-[var(--matcha-mid)]" : "text-[var(--rose-soft)]"
                  }`}
                >
                  {cap.index}
                </span>
                <h3
                  className={`font-display text-[21px] font-bold leading-snug tracking-[-0.015em] transition-transform duration-200 group-hover:translate-x-1 ${
                    isMatcha ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                  }`}
                >
                  {cap.title}
                </h3>
              </div>

              {/* Column 2: Justified Description */}
              <p className="text-justify text-[14px] leading-[1.75] text-[var(--muted-text)]">
                {cap.description}
              </p>

              {/* Column 3: Minimal Bullet Focus List (No Pills/Boxes) */}
              <ul className="font-mono-ui space-y-1.5 text-[12px] text-[var(--plum)]">
                {cap.tags.map((tag) => (
                  <li key={tag} className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isMatcha ? "bg-[var(--matcha-ink)]" : "bg-[var(--rose-mid)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
