import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdjacentProjects, getProject, visibleProjects } from "@/data/projects";
import { getBrand } from "@/data/brands";
import { contactContent } from "@/data/contact";
import { isHidden, isPlaceholder, visibleTexts } from "@/lib/content";
import { projectJsonLd } from "@/lib/seo";
import { contactHrefForProject } from "@/lib/contact-prefill";
import { Content } from "@/components/ui/Content";
import { CTA } from "@/components/CTA";
import { CaseHeader } from "@/sections/case-study/CaseHeader";
import { CaseBlock } from "@/sections/case-study/CaseBlock";
import { CaseInvolvement } from "@/sections/case-study/CaseInvolvement";
import { CaseResults } from "@/sections/case-study/CaseResults";
import { CaseGallery } from "@/sections/case-study/CaseGallery";
import { CaseLearnings } from "@/sections/case-study/CaseLearnings";
import { CaseNav } from "@/sections/case-study/CaseNav";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
const EMPTY_STATIC_EXPORT_SLUG = "__sin-proyectos__";

export function generateStaticParams() {
  const params = visibleProjects.map((p) => ({ slug: p.slug }));
  // Next 16 exige al menos un parámetro con `output: "export"`. El slug técnico
  // llega a `notFound()` y permite exportar cuando P-21 oculta todos los casos.
  return params.length > 0 ? params : [{ slug: EMPTY_STATIC_EXPORT_SLUG }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const brand = getBrand(project.brandId);
  const title = isPlaceholder(project.title) ? `Proyecto ${slug}` : project.title;
  const brandName = isPlaceholder(brand.name) ? "" : ` · ${brand.name}`;
  const description = isPlaceholder(project.summary)
    ? `Caso de estudio${brandName}: contexto, estrategia, participación y resultados.`
    : project.summary;
  // Sin portada, se usan las imágenes generadas del sitio (app/opengraph-image y app/twitter-image).
  const cover = project.cover.src ? [{ url: project.cover.src, alt: project.cover.alt }] : undefined;

  return {
    title: `${title}${brandName}`,
    description,
    alternates: { canonical: `/proyectos/${slug}` },
    openGraph: {
      type: "article",
      url: `/proyectos/${slug}`,
      title,
      description,
      images: cover ?? ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description, images: cover ?? ["/twitter-image"] },
  };
}

const band = "bg-paper has-[section]:py-16 sm:has-[section]:py-24";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const jsonLd = projectJsonLd(project);

  return (
    <article>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      <CaseHeader project={project} />

      {/* Las bandas solo tienen alto si contienen algún bloque visible. */}
      <div data-surface="paper" className={band}>
        <div className="container-site grid gap-4 lg:grid-cols-2 lg:gap-5">
          <CaseBlock id="contexto" label="Contexto" text={project.context} tone="sand" />
          <CaseBlock id="objetivo" label="Objetivo" text={project.objective} tone="peach" />
          <CaseBlock id="reto" label="Reto" text={project.challenge} tone="carbon" />
          <CaseBlock id="estrategia" label="Estrategia" text={project.strategy} tone="clay" />
        </div>
      </div>

      <CaseInvolvement project={project} />

      <div data-surface="paper" className={band}>
        <div className="container-site grid gap-16 sm:gap-20">
          <CaseBlock id="ejecucion" label="Ejecución" text={project.execution} tone="blush" wide>
            {visibleTexts(project.deliverables).length > 0 && (
              <div className="mt-10">
                <h3 className="font-bold">Contenido y piezas desarrolladas</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {visibleTexts(project.deliverables).map((d, i) => (
                    <li key={i} data-reveal-tag="" className="rounded-pill border border-ink/45 px-4 py-1.5 text-sm">
                      <Content text={d} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CaseBlock>

          {project.results.some((r) => !isHidden(r.value) && !isHidden(r.label)) && (
            <CaseBlock id="resultados" label="Resultados">
              <CaseResults results={project.results} />
            </CaseBlock>
          )}
        </div>
      </div>

      <CaseGallery items={project.gallery} />

      <CaseLearnings text={project.learnings} />

      <CaseNav prev={prev} next={next} />

      <CTA
        heading={contactContent.ctaHeading}
        text={contactContent.ctaText}
        buttonLabel={contactContent.ctaButton}
        href={contactHrefForProject(project.slug)}
      />
    </article>
  );
}
