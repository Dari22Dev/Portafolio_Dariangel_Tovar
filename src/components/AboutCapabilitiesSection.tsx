import { CAPABILITIES } from "@/data/portfolio";

export function AboutCapabilitiesSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-14"
      aria-labelledby="about-title"
    >
      <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--forest)]">
        01 · perfil
      </p>
      <h2
        id="about-title"
        className="font-display mb-4 text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
      >
        Sobre mí
      </h2>
      <p className="max-w-[860px] text-justify text-[15.5px] leading-[1.85] text-[var(--muted-text)] sm:text-[16px]">
        Soy estudiante de Licenciatura en Informática y me oriento al
        desarrollo full stack, con un gran interés por el UI/UX y el diseño de
        interfaces. Actualmente estoy consolidando mi experiencia práctica a
        través de proyectos académicos y personales, enfocándome en construir
        aplicaciones organizadas, funcionales y fáciles de usar. Me gusta
        abordar cada desarrollo con orden, atención al detalle visual y
        disposición para seguir aprendiendo en cada etapa.
      </p>

      {/* Editorial 3-Column Capabilities Strip with Frame 1 Matcha & Blush Accents */}
      <div className="mt-9 grid grid-cols-1 divide-y divide-[#d9eadc] overflow-hidden rounded-[18px] border border-[#cde6d0] bg-[var(--surface)] shadow-[0_8px_24px_rgba(28,87,45,0.04)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {CAPABILITIES.map((cap, idx) => {
          const isMatcha = idx !== 1;
          return (
            <article
              key={cap.id}
              className={`relative flex flex-col justify-between p-5 transition-colors sm:p-6 ${
                isMatcha
                  ? "bg-gradient-to-b from-[#f5fff7] to-[var(--surface)] hover:from-[#ebffef]"
                  : "bg-gradient-to-b from-[#fff7fa] to-[var(--surface)] hover:from-[#ffeff5]"
              }`}
            >
              <span
                className={`absolute top-0 right-0 left-0 h-[3px] ${
                  isMatcha ? "bg-[var(--matcha)]" : "bg-[var(--blush)]"
                }`}
                aria-hidden="true"
              />
              <div>
                <span
                  className={`font-mono-ui mb-2.5 inline-block text-[11px] font-medium tracking-[0.12em] ${
                    isMatcha ? "text-[var(--forest)]" : "text-[var(--berry-deep)]"
                  }`}
                >
                  {cap.index}
                </span>
                <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-justify text-[13.5px] leading-[1.72] text-[var(--muted-text)]">
                  {cap.description}
                </p>
              </div>

              <p
                className={`font-mono-ui mt-5 border-t pt-3 text-[10.5px] leading-relaxed ${
                  isMatcha
                    ? "border-[#dceee0] text-[var(--forest)]"
                    : "border-[#f2dce5] text-[var(--berry-deep)]"
                }`}
              >
                {cap.tags.join(" · ")}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
