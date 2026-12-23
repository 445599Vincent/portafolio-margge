import Link from "next/link";
import type { ProjectCardData } from "@/lib/types";
import { cn, isHidden } from "@/lib/content";
import { Content } from "./ui/Content";
import { MediaFrame } from "./ui/MediaFrame";
import { ArrowUpRight } from "./ui/Icons";

/**
 * Superficies de las fichas, en el orden en que se reparten. Todas (también en hover) admiten su
 * texto con contraste AA. `number` es el color del número decorativo y `action`, el del botón de flecha.
 * El caso de estudio reutiliza la superficie de su ficha; `name` es su valor de `data-surface`.
 */
export const projectSurfaces = [
  {
    name: "carbon",
    card: "on-dark bg-carbon text-paper",
    hover: "hover:bg-ink",
    number: "text-peach",
    action: "bg-peach text-ink",
  },
  {
    name: "peach",
    card: "on-color bg-peach text-ink",
    hover: "hover:bg-tint-peach",
    number: "text-terracotta",
    action: "bg-ink text-peach",
  },
  {
    name: "terracotta",
    card: "on-color bg-terracotta text-ink",
    hover: "hover:bg-peach",
    number: "text-ink",
    action: "bg-ink text-paper",
  },
  {
    name: "paper",
    card: "on-color bg-tint-clay text-ink",
    hover: "hover:bg-peach",
    number: "text-terracotta",
    action: "bg-ink text-paper",
  },
  {
    name: "ink",
    card: "on-dark bg-ink text-paper",
    hover: "hover:bg-carbon",
    number: "text-terracotta",
    action: "bg-terracotta text-ink",
  },
];

type Props = {
  project: ProjectCardData;
  /** Posición del proyecto en la lista completa: fija su número y su color aunque se filtre. */
  index: number;
  /** Ficha de 2×2 en escritorio: tipografía mayor, resumen y texto «Ver caso». */
  large?: boolean;
  className?: string;
};

export function ProjectCard({ project, index, large, className }: Props) {
  const surface = projectSurfaces[index % projectSurfaces.length];
  // Marca y año provisionales no se muestran en producción (ni su separador)
  const meta = [project.brandName, project.year].filter((text) => !isHidden(text));
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card-lg transition-[background-color,translate,box-shadow] duration-500 ease-(--ease-out-soft)",
        "hover:shadow-[0_24px_48px_-24px_rgb(31_28_25/0.55)] motion-safe:hover:-translate-y-1.5",
        // El enlace cubre toda la ficha: el foco se dibuja alrededor de ella.
        "has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent",
        surface.card,
        surface.hover,
        className,
      )}
    >
      {project.cover.src && (
        <div className="flex-1 p-2 pb-0">
          <MediaFrame
            media={project.cover}
            aspect={large ? "h-full min-h-64 sm:min-h-80" : "h-full min-h-52"}
            sizes={
              large
                ? "(min-width: 1024px) 48vw, 100vw"
                : "(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
            }
            imgClassName="transition-transform duration-700 ease-(--ease-out-soft) motion-safe:group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className={cn("flex flex-col", !project.cover.src && "flex-1", large ? "p-6 sm:p-8" : "p-6")}>
        <ul className="flex flex-wrap gap-1.5">
          {project.categoryLabels.map((label) => (
            <li
              key={label}
              data-reveal-tag=""
              className="rounded-pill border border-current/45 px-3 py-1 text-xs font-bold"
            >
              {label}
            </li>
          ))}
        </ul>

        {/* Sin portada, el número es el motivo gráfico de la ficha. */}
        {!project.cover.src && (
          <span
            aria-hidden
            className={cn(
              "font-display mt-auto block pt-6 leading-[0.8] tracking-[-0.06em]",
              large ? "text-[clamp(8rem,38vw,18rem)] lg:text-[clamp(14rem,22vw,20rem)]" : "text-8xl",
              surface.number,
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <h3
          className={cn(
            "font-display text-balance",
            large ? "mt-8 text-4xl sm:text-5xl" : "mt-6 text-[1.75rem] leading-[1.05]",
          )}
        >
          <Link
            href={`/proyectos/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            <Content text={project.title} />
          </Link>
        </h3>

        {large && (
          <Content text={project.summary} as="p" className="mt-4 max-w-prose leading-relaxed" />
        )}

        <div className="mt-5 flex items-end justify-between gap-4">
          <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
            {meta.map((text, i) => (
              <span key={i} className="contents">
                {i > 0 && <span aria-hidden>·</span>}
                <Content text={text} />
              </span>
            ))}
          </p>
          <span className="flex shrink-0 items-center gap-3 text-sm font-bold">
            {large && "Ver caso"}
            <span
              aria-hidden
              className={cn("flex size-11 items-center justify-center rounded-pill", surface.action)}
            >
              <ArrowUpRight className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
