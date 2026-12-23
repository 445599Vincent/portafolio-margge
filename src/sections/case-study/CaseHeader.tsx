import Link from "next/link";
import type { Project } from "@/lib/types";
import { getBrand } from "@/data/brands";
import { getCategoryLabel } from "@/data/categories";
import { Content } from "@/components/ui/Content";
import { cn, isHidden, showPlaceholders } from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ArrowLeft } from "@/components/ui/Icons";
import { projectSurface } from "./project-surface";

/** Cartel que ocupa el lugar de la portada mientras no hay imagen: contrasta con cada cabecera. */
const posters: Record<string, string> = {
  carbon: "on-color bg-peach text-ink",
  peach: "on-dark bg-carbon text-peach",
  terracotta: "on-dark bg-ink text-peach",
  clay: "on-color bg-terracotta text-ink",
  ink: "on-color bg-terracotta text-ink",
};

export function CaseHeader({ project }: { project: Project }) {
  const brand = getBrand(project.brandId);
  const surface = projectSurface(project);
  const meta = [
    { label: "Marca", value: brand.name },
    { label: "Año", value: project.year },
    { label: "Industria", value: project.industry },
    { label: "Rol de Margge", value: project.role },
    { label: "Tipo de proyecto", value: project.type },
  ].filter((m) => !isHidden(m.value));

  return (
    <header data-surface={surface.name} className={cn(surface.card, "pt-28 pb-16 sm:pt-32 sm:pb-24")}>
      <div className="container-site">
        <Link
          href="/#proyectos"
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-pill border border-current/45 px-5 text-sm font-bold transition-colors duration-300 hover:border-current"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
          Volver a proyectos
        </Link>

        <ul className="mt-12 flex flex-wrap gap-2 text-sm font-bold sm:mt-16">
          <li data-reveal-tag="auto" className={cn("rounded-pill px-4 py-1.5", surface.action)}>
            Caso de estudio
          </li>
          {project.categories.map((c) => (
            <li key={c} data-reveal-tag="auto" className="rounded-pill border border-current/45 px-4 py-1.5">
              {getCategoryLabel(c)}
            </li>
          ))}
        </ul>

        <h1 className="font-display animate-fade-up mt-6 text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] text-balance wrap-break-word hyphens-auto">
          <Content text={project.title} />
        </h1>
        <Content
          text={project.summary}
          as="p"
          className="animate-fade-up mt-8 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl"
        />

        {meta.length > 0 && (
          <dl className="on-light mt-12 flex flex-wrap gap-3 text-ink">
            {meta.map((m) => (
              <div key={m.label} className="min-w-0 flex-1 tile-hover basis-36 rounded-card bg-paper p-5 raised:bg-white sm:basis-44">
                <dt className="text-sm text-muted">{m.label}</dt>
                <Content text={m.value} as="dd" className="mt-2 leading-snug font-bold wrap-break-word" />
              </div>
            ))}
          </dl>
        )}

        <div className={meta.length > 0 ? "mt-4" : "mt-12"}>
          {project.cover.src ? (
            <MediaFrame
              media={project.cover}
              aspect="aspect-[4/3] sm:aspect-[16/9]"
              sizes="(min-width: 1344px) 1248px, 100vw"
              preload
              className="rounded-card-lg"
            />
          ) : (
            <div
              className={cn(
                "flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-card-lg p-6 sm:aspect-[5/2] sm:p-10",
                posters[surface.name],
              )}
            >
              <p className="text-right text-sm sm:text-base">
                {showPlaceholders && <span className="ph">[Agregar imagen principal del proyecto]</span>}
              </p>
              <span
                aria-hidden
                className="font-display block text-[clamp(9rem,31vw,27rem)] leading-[0.74] tracking-[-0.06em]"
              >
                {surface.position}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
