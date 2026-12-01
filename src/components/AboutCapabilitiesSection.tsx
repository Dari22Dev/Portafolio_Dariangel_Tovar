import { Database, Layers, LayoutTemplate } from "lucide-react";
import { CAPABILITIES, type CapabilityItem } from "@/data/portfolio";

const TONE_STYLES: Record<
  CapabilityItem["tone"],
  { card: string; badge: string; iconBox: string }
> = {
  blush: {
    card: "border-[#f3d0de] bg-gradient-to-br from-[#fffdfb] to-[#fff4f8]",
    badge: "border-[#f1cade] bg-white text-[var(--berry-deep)]",
    iconBox: "bg-[var(--petal)]/80 text-[var(--berry-deep)]",
  },
  matcha: {
    card: "border-[#c7eccb] bg-gradient-to-br from-[#fffdfb] to-[#f3fff5]",
    badge: "border-[#c3e9c8] bg-white text-[var(--forest)]",
    iconBox: "bg-[var(--mint-soft)]/80 text-[var(--forest)]",
  },
  cream: {
    card: "border-[#edd9c4] bg-gradient-to-br from-[#fffdfb] to-[#fff8f0]",
    badge: "border-[#ebd4bc] bg-white text-[#8a4714]",
    iconBox: "bg-[#f9dcb3]/65 text-[#8a4714]",
  },
};

function CapabilityIcon({ id }: { id: CapabilityItem["id"] }) {
  switch (id) {
    case "uiux":
      return <LayoutTemplate className="h-5 w-5" aria-hidden="true" />;
    case "fullstack":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "data":
      return <Database className="h-5 w-5" aria-hidden="true" />;
  }
}

export function AboutCapabilitiesSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-14"
      aria-labelledby="about-title"
    >
      <p className="font-mono-ui mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
        01 / sobre mí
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

      {/* 3 Pillars: What I build */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {CAPABILITIES.map((cap) => {
          const style = TONE_STYLES[cap.tone];
          return (
            <article
              key={cap.id}
              className={`flex flex-col justify-between rounded-[20px] border p-5 shadow-[0_8px_22px_rgba(45,27,34,0.04)] transition-transform duration-200 hover:-translate-y-0.5 ${style.card}`}
            >
              <div>
                <div
                  className={`mb-4 grid h-10 w-10 place-items-center rounded-[12px] ${style.iconBox}`}
                >
                  <CapabilityIcon id={cap.id} />
                </div>
                <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.015em] text-[var(--plum)]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-[var(--muted-text)]">
                  {cap.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono-ui rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${style.badge}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
