import type { Project } from "@/lib/types";
import { getBrand } from "@/data/brands";
import { site } from "@/data/site";
import { Content } from "@/components/ui/Content";
import { visibleTexts } from "@/lib/content";

/**
 * Bloque clave del caso: separa claramente
 * "trabajó con esta marca" (ficha clara) de "fue responsable de estas acciones" (ficha durazno).
 * El trabajo del equipo va aparte, en una ficha sin relleno.
 */
export function CaseInvolvement({ project }: { project: Project }) {
  const { collaboration } = project.involvement;
  const responsibleFor = visibleTexts(project.involvement.responsibleFor);
  const teamContributions = visibleTexts(project.involvement.teamContributions ?? []);
  const brand = getBrand(project.brandId);
  const hasCollaboration = visibleTexts([brand.name, collaboration]).length > 0;
  if (!hasCollaboration && responsibleFor.length === 0 && teamContributions.length === 0) return null;

  return (
    <section
      aria-labelledby="participacion-title"
      data-surface="carbon"
      className="on-dark bg-carbon py-16 text-paper sm:py-24"
    >
      <div className="container-site">
        <h2
          id="participacion-title"
          className="font-display text-[2.75rem] text-balance text-white sm:text-6xl lg:text-7xl"
          data-reveal
        >
          Participación de {site.shortName}
        </h2>

        <div className="mt-10 flex flex-col gap-4 sm:mt-14 lg:flex-row lg:gap-5">
          {hasCollaboration && (
            <div className="on-light min-w-0 flex-1 tile-hover rounded-card-lg bg-paper raised:bg-white p-6 text-ink sm:p-9" data-reveal>
              <h3 className="font-bold text-muted">Colaboración con la marca</h3>
              <Content text={brand.name} as="p" className="font-display mt-6 text-3xl wrap-break-word sm:text-4xl" />
              <Content text={collaboration} as="p" className="mt-4 text-lg leading-relaxed" />
            </div>
          )}

          {responsibleFor.length > 0 && (
            <div className="on-color min-w-0 flex-[1.7] tile-hover rounded-card-lg bg-peach raised:bg-tint-peach p-6 text-ink sm:p-9" data-reveal>
              <h3 className="font-display text-3xl text-balance sm:text-4xl">
                Responsabilidad directa de {site.shortName}
              </h3>
              <ul className="mt-6 divide-y divide-ink/25 border-t border-ink/25">
                {responsibleFor.map((item, i) => (
                  <li key={i} className="flex gap-4 py-4 text-lg leading-snug font-medium last:pb-0">
                    <span aria-hidden className="mt-[0.35em] size-3 shrink-0 rounded-pill bg-ink" />
                    <Content text={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {teamContributions.length > 0 && (
          <div
            className="tile-hover mt-4 grid gap-6 rounded-card-lg border border-paper/45 p-6 raised:bg-ink sm:p-9 lg:mt-5 lg:grid-cols-[1fr_1.7fr] lg:gap-14"
            data-reveal
          >
            <div>
              <h3 className="font-bold">Trabajo del equipo o la agencia</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">
                Se incluye como contexto. No se atribuye a {site.shortName}.
              </p>
            </div>
            <ul className="space-y-3">
              {teamContributions.map((item, i) => (
                <li key={i} className="flex gap-4 leading-relaxed">
                  <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-current" />
                  <Content text={item} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
