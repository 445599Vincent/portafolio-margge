import type { ReactNode } from "react";
import { Content } from "@/components/ui/Content";
import { cn, isHidden } from "@/lib/content";

/** Color de la ficha y, tras `raised:`, el que toma al responder al puntero o al foco. */
const tones = {
  sand: { surface: "sand", card: "on-light bg-tint-sand raised:bg-tint-clay" },
  clay: { surface: "clay", card: "on-light bg-tint-clay raised:bg-tint-peach" },
  blush: { surface: "clay", card: "on-light bg-tint-peach raised:bg-tint-clay" },
  peach: { surface: "peach", card: "on-color bg-peach raised:bg-tint-peach" },
  carbon: { surface: "carbon", card: "on-dark bg-carbon text-paper raised:bg-ink" },
};

type Props = {
  label: string;
  /** Texto simple (se resalta si es placeholder) o contenido libre. */
  text?: string;
  children?: ReactNode;
  id?: string;
  /** Sin tono, el bloque va directamente sobre el fondo de la página. */
  tone?: keyof typeof tones;
  /** A todo el ancho: titular a la izquierda y contenido a la derecha en escritorio. */
  wide?: boolean;
};

/** Bloque de contenido del caso de estudio: titular y texto en una ficha de color. */
export function CaseBlock({ label, text, children, id, tone, wide }: Props) {
  // Sin texto visible ni contenido adicional, el bloque no se muestra
  if ((text === undefined || isHidden(text)) && !children) return null;
  return (
    <section
      aria-labelledby={id}
      data-surface={tone ? tones[tone].surface : "paper"}
      className={cn(
        "min-w-0",
        tone && ["tile-hover rounded-card-lg p-6 sm:p-9 lg:p-10", tones[tone].card].join(" "),
        // Si el número de bloques visibles es impar, el último cierra la fila.
        !wide && "lg:last:odd:col-span-full",
        wide && "lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-12",
      )}
      data-reveal
    >
      <h2
        id={id}
        className={cn("font-display text-balance", tone ? "text-4xl sm:text-5xl" : "text-[2.75rem] sm:text-6xl")}
      >
        {label}
      </h2>
      <div className={cn("mt-6", wide && "lg:mt-1")}>
        {text !== undefined && (
          <Content text={text} as="p" className="max-w-prose text-lg leading-relaxed text-pretty wrap-break-word" />
        )}
        {children}
      </div>
    </section>
  );
}
