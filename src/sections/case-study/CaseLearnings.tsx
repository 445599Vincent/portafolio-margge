import { Content } from "@/components/ui/Content";
import { isHidden } from "@/lib/content";

/** Cierre del caso: aprendizajes en una banda de color, con el texto en grande. */
export function CaseLearnings({ text }: { text: string }) {
  if (isHidden(text)) return null;
  return (
    <section
      aria-labelledby="aprendizajes"
      data-surface="peach"
      className="on-color bg-peach py-16 text-ink sm:py-24"
    >
      <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16" data-reveal>
        <h2 id="aprendizajes" className="font-display text-[2.75rem] text-balance sm:text-6xl">
          Aprendizajes e impacto
        </h2>
        <Content text={text} as="p" className="text-xl leading-relaxed text-pretty sm:text-2xl lg:pt-2" />
      </div>
    </section>
  );
}
