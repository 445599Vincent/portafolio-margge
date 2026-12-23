"use client";

import { type CSSProperties, useMemo } from "react";
import type { Category, ProjectCardData } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";
import { cn } from "@/lib/content";
import { setSearchParam, useSearchParam } from "@/lib/use-search-param";

type Props = { projects: ProjectCardData[]; categories: Category[] };

const ALL = "todos";
/** Parámetro de URL que guarda el filtro activo: /?categoria=branding#proyectos */
const PARAM = "categoria";

/**
 * Tamaño de cada ficha para que el mosaico cierre sin huecos con cualquier número de proyectos.
 * Escritorio (4 columnas): la primera ocupa 2×2, las cuatro siguientes llenan el 2×2 de al lado
 * y el resto va en filas de cuatro; cuando faltan fichas para cerrar un bloque, crecen las que hay.
 * Tableta (2 columnas): la primera a lo ancho y, si sobra una, la última también.
 */
function tileSpan(i: number, total: number) {
  if (i === 0) return total === 1 ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-2 lg:row-span-2";
  const tablet = total % 2 === 0 && i === total - 1 && "sm:col-span-2";
  const beside = Math.min(total - 1, 4);
  if (i <= 4) {
    if (beside === 1) return cn(tablet, "lg:col-span-2 lg:row-span-2");
    if (beside === 2 || (beside === 3 && i === 1)) return cn(tablet, "lg:col-span-2");
    return cn(tablet, "lg:col-span-1");
  }
  const inRow = (i - 5) % 4;
  const rowSize = Math.min(total - 5 - (i - 5 - inRow), 4);
  if (rowSize === 1) return cn(tablet, "lg:col-span-4");
  if (rowSize === 2 || (rowSize === 3 && inRow === 0)) return cn(tablet, "lg:col-span-2");
  return cn(tablet, "lg:col-span-1");
}

export function ProjectsGallery({ projects, categories }: Props) {
  // La URL es la fuente del filtro (enlaces compartibles); en el servidor siempre es "todos".
  const requested = useSearchParam(PARAM);
  const filter = requested && categories.some((c) => c.id === requested) ? requested : ALL;
  const setFilter = (id: string) => setSearchParam(PARAM, id === ALL ? null : id);

  // Cada proyecto conserva su posición original: de ella dependen su número y su color.
  const numbered = useMemo(() => projects.map((project, index) => ({ project, index })), [projects]);
  const visible = useMemo(
    () => (filter === ALL ? numbered : numbered.filter(({ project }) => project.categories.includes(filter))),
    [filter, numbered],
  );

  const options = [{ id: ALL, label: "Todos" }, ...categories];

  return (
    <div className="mt-14">
      <div
        role="group"
        aria-label="Filtrar proyectos por categoría"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {options.map((o) => {
          const count =
            o.id === ALL ? projects.length : projects.filter((p) => p.categories.includes(o.id)).length;
          const selected = filter === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(o.id)}
              className={cn(
                // `relative`: contiene el texto sr-only dentro del carrusel (evita scroll horizontal en móvil)
                "relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill px-5 text-sm font-medium transition-colors duration-300",
                selected
                  ? "bg-ink text-paper"
                  : "bg-paper-2 text-ink hover:bg-peach",
              )}
            >
              {o.label}
              <span aria-hidden className={cn("text-xs", selected ? "text-peach" : "text-muted")}>
                {count}
              </span>
              <span className="sr-only">
                , {count} {count === 1 ? "proyecto" : "proyectos"}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "proyecto" : "proyectos"}
      </p>

      {/* `key`: al filtrar, el mosaico se monta de nuevo y las fichas vuelven a aparecer. */}
      <ul
        key={filter}
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(21rem,auto)] lg:grid-cols-4 lg:gap-5"
      >
        {visible.map(({ project, index }, i) => (
          <li
            key={project.slug}
            data-reveal
            style={{ "--reveal-delay": `${(i % 5) * 70}ms` } as CSSProperties}
            className={cn("min-w-0", tileSpan(i, visible.length))}
          >
            <ProjectCard project={project} index={index} large={i === 0 || visible.length === 2} />
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="py-16 text-center text-muted">No hay proyectos en esta categoría todavía.</p>
      )}
    </div>
  );
}
