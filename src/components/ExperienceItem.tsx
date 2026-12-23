import Link from "next/link";
import type { ExperienceEntry } from "@/lib/types";
import { getProject } from "@/data/projects";
import { getBrand, brands } from "@/data/brands";
import { Content } from "./ui/Content";
import { visibleTexts } from "@/lib/content";
import { ArrowUpRight } from "./ui/Icons";

/** Resuelve un id de brands.ts a su nombre, o devuelve el texto tal cual. */
function accountName(value: string) {
  return brands.some((b) => b.id === value) ? getBrand(value).name : value;
}

export function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const projects = entry.highlightedProjects.map(getProject).filter((p) => p !== undefined);
  const responsibilities = visibleTexts(entry.responsibilities);
  const accounts = visibleTexts(entry.accounts.map(accountName));

  return (
    <li data-reveal>
      <div className="on-light tile-hover grid gap-8 rounded-card-lg bg-paper p-6 raised:bg-white sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12 lg:p-10">
        <div>
          <div className="flex flex-wrap gap-2">
            <p data-reveal-tag="" className="on-dark rounded-pill bg-carbon px-4 py-1.5 text-sm font-bold text-paper">
              <Content text={entry.period} />
            </p>
            <p data-reveal-tag="" className="on-color rounded-pill bg-peach px-4 py-1.5 text-sm font-bold text-ink">
              <Content text={entry.role} />
            </p>
          </div>
          <Content text={entry.company} as="h3" className="font-display mt-6 text-3xl text-balance sm:text-4xl" />
          {entry.location && <Content text={entry.location} as="p" className="mt-3 text-muted" />}
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {responsibilities.length > 0 && (
            <div className="sm:col-span-2">
              <h4 className="eyebrow text-muted">Responsabilidades</h4>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed">
                {responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-0.5 w-3 shrink-0 bg-terracotta" />
                    <Content text={r} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {accounts.length > 0 && (
            <div>
              <h4 className="eyebrow text-muted">Marcas / cuentas</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {accounts.map((a, i) => (
                  <li key={i} data-reveal-tag="" className="rounded-pill border border-ink/40 px-3 py-1 text-sm">
                    <Content text={a} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <h4 className="eyebrow text-muted">Proyectos destacados</h4>
              <ul className="mt-1">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/proyectos/${p.slug}`}
                      className="group inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
                    >
                      <Content text={p.title} />
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
