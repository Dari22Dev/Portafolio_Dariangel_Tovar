import { CAPABILITIES } from "@/data/portfolio";

export function AboutCapabilitiesSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-14"
      aria-labelledby="about-title"
    >
      <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
        01 · perfil
      </p>
      <h2
        id="about-title"
        className="font-display mb-4 text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
      >
        Sobre mí
      </h2>
      <p className="max-w-[860px] text-[15.5px] leading-[1.85] text-[var(--muted-text)] sm:text-[16px]">
        Soy estudiante de Licenciatura en Informática y me oriento al
        desarrollo full stack, con un gran interés por el UI/UX y el diseño de
        interfaces. Actualmente estoy consolidando mi experiencia práctica a
        través de proyectos académicos y personales, enfocándome en construir
        aplicaciones organizadas, funcionales y fáciles de usar. Me gusta
        abordar cada desarrollo con orden, atención al detalle visual y
        disposición para seguir aprendiendo en cada etapa.
      </p>

      {/* Editorial 3-Column Capabilities Strip (Muted Rose & Sage, no AI cards) */}
      <div className="mt-9 grid grid-cols-1 divide-y divide-[var(--border)] rounded-[18px] border border-[var(--border)] bg-[var(--surface)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {CAPABILITIES.map((cap, idx) => (
          <article
            key={cap.id}
            className="flex flex-col justify-between p-5 transition-colors hover:bg-[#fff9fb] sm:p-6"
          >
            <div>
              <span
                className={`font-mono-ui mb-2.5 inline-block text-[10.5px] font-medium tracking-[0.12em] ${
                  idx === 1 ? "text-[#2c5e3a]" : "text-[var(--berry-deep)]"
                }`}
              >
                {cap.index}
              </span>
              <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                {cap.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.72] text-[var(--muted-text)]">
                {cap.description}
              </p>
            </div>

            <p className="font-mono-ui mt-5 border-t border-[var(--border)]/80 pt-3 text-[10.5px] leading-relaxed text-[var(--muted-text)]">
              {cap.tags.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
