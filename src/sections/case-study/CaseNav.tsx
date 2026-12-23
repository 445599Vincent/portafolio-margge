import Link from "next/link";
import type { Project } from "@/lib/types";
import { Content } from "@/components/ui/Content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/content";
import { projectSurface } from "./project-surface";

type Props = { prev?: Project; next?: Project };

/** Navegación entre proyectos (con el color y el número de su ficha) + regreso al portafolio. */
export function CaseNav({ prev, next }: Props) {
  // Con solo dos proyectos, anterior y siguiente son el mismo: basta una ficha.
  const showPrev = prev && prev.slug !== next?.slug;
  return (
    <nav aria-label="Otros proyectos" data-surface="paper" className="bg-paper py-16 sm:py-24">
      <div className="container-site">
        {(showPrev || next) && (
          <ul className="mb-8 grid gap-4 sm:mb-10 sm:auto-cols-fr sm:grid-flow-col lg:gap-5">
            {showPrev && <CaseNavCard project={prev} direction="prev" />}
            {next && <CaseNavCard project={next} direction="next" />}
          </ul>
        )}
        <div className="flex justify-center">
          <ButtonLink href="/#proyectos" variant="secondary" arrow={false}>
            Todos los proyectos
          </ButtonLink>
        </div>
      </div>
    </nav>
  );
}

function CaseNavCard({ project, direction }: { project: Project; direction: "prev" | "next" }) {
  const surface = projectSurface(project);
  const isNext = direction === "next";
  const Arrow = isNext ? ArrowRight : ArrowLeft;
  return (
    <li className="min-w-0" data-reveal>
      <Link
        href={`/proyectos/${project.slug}`}
        className={cn(
          "group tile-hover flex h-full flex-col rounded-card-lg p-6 focus-visible:outline-3 focus-visible:outline-accent sm:p-8",
          surface.card,
          surface.hover,
        )}
      >
        <span className={cn("flex items-center gap-4 font-bold", isNext && "justify-between")}>
          {isNext && "Siguiente"}
          <span
            aria-hidden
            className={cn("flex size-11 shrink-0 items-center justify-center rounded-pill", surface.action)}
          >
            <Arrow
              className={cn(
                "size-5 transition-transform duration-300",
                isNext ? "motion-safe:group-hover:translate-x-0.5" : "motion-safe:group-hover:-translate-x-0.5",
              )}
            />
          </span>
          {!isNext && "Anterior"}
        </span>
        <span
          aria-hidden
          className={cn(
            "font-display mt-auto block pt-12 text-8xl leading-[0.8] tracking-[-0.06em] sm:pt-16 lg:text-9xl",
            surface.number,
          )}
        >
          {surface.position}
        </span>
        <Content
          text={project.title}
          as="span"
          className="font-display mt-6 block text-3xl text-balance wrap-break-word hyphens-auto sm:text-4xl"
        />
      </Link>
    </li>
  );
}
