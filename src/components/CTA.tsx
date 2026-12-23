import type { CSSProperties, ReactNode } from "react";
import { ButtonLink } from "./ui/ButtonLink";

type Props = {
  heading: string;
  text?: string;
  buttonLabel: string;
  href: string;
  /** Contenido adicional (p. ej. enlaces de contacto). */
  children?: ReactNode;
  headingId?: string;
};

/** Sección de llamada a la acción sobre terracota viva (cierra la home y los casos de estudio). */
export function CTA({ heading, text, buttonLabel, href, children, headingId = "cta-title" }: Props) {
  return (
    <section aria-labelledby={headingId} data-surface="terracotta" className="on-color bg-terracotta text-ink">
      <div className="container-site py-20 sm:py-28 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <h2
            id={headingId}
            className="font-display text-[clamp(3rem,13vw,4.5rem)] text-balance sm:text-7xl lg:text-8xl"
            data-reveal
          >
            {heading}
          </h2>
          <div className="lg:pb-2" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            {text && <p className="max-w-md text-lg leading-relaxed font-medium sm:text-xl">{text}</p>}
            <ButtonLink href={href} variant="on-peach" className="mt-8 min-h-14 px-8">
              {buttonLabel}
            </ButtonLink>
          </div>
        </div>
        {children && (
          <div className="mt-14 border-t-2 border-ink pt-8" data-reveal>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
