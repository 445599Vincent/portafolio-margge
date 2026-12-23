import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { heroPhoto, about } from "@/data/about";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Content } from "@/components/ui/Content";
import { sectionVisible } from "@/data/sections";
import { isHidden } from "@/lib/content";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;

/** Arco: radio superior igual a medio ancho (50 % × 40 % en proporción 4:5), base con radio de ficha. */
const ARCH = "rounded-card rounded-t-[50%_40%]";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");
  // La primera cifra de "Sobre mí" es la que se destaca en la insignia del retrato.
  const [highlight] = about.stats;
  return (
    <section
      id="inicio"
      aria-label="Presentación"
      data-surface="carbon"
      className="on-dark relative bg-carbon pt-28 pb-16 text-paper sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="container-site grid gap-y-10 lg:grid-cols-[1.5fr_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-16">
        <div className="lg:self-end">
          <h1
            className="font-display animate-fade-up text-[clamp(4rem,23vw,11.5rem)] text-white lg:text-[clamp(8rem,13.4vw,11.5rem)]"
            style={delay(0)}
          >
            {first}
            <br />
            <span className="text-peach">{rest.join(" ")}</span>
          </h1>

          {/* Sin entrada propia: la etiqueta ya rebota y la ciudad aparece aparte. */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <p data-reveal-tag="auto" className="eyebrow rounded-pill bg-terracotta px-4 py-2.5 text-ink">
              {site.title}
            </p>
            {!isHidden(site.contact.location) && (
              <p className="eyebrow animate-fade-up rounded-pill border border-paper/40 px-4 py-2.5" style={delay(160)}>
                <Content text={site.contact.location} />
              </p>
            )}
          </div>

          <p
            className="font-display animate-fade-up mt-8 max-w-xl text-3xl leading-tight text-balance text-white sm:text-4xl"
            style={delay(160)}
          >
            {site.tagline}
          </p>
          <p
            className="animate-fade-up mt-5 max-w-lg text-base leading-relaxed text-paper/85 sm:text-lg"
            style={delay(220)}
          >
            {site.intro}
          </p>
        </div>

        {/* Sin animación de entrada: es el elemento LCP y debe pintarse de inmediato. */}
        <div className="on-color relative mx-auto w-full max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-end">
          <div className={`bg-peach p-3 sm:p-4 ${ARCH}`}>
            <MediaFrame
              media={heroPhoto}
              aspect="aspect-[4/5]"
              preload
              sizes="(min-width: 1024px) 36vw, (min-width: 640px) 26rem, calc(100vw - 4rem)"
              label="[Agregar fotografía profesional de Margge]"
              className={ARCH}
            />
          </div>
          {highlight && !isHidden(highlight.value) && (
            <p
              data-reveal-tag="auto"
              className="tag-badge absolute -bottom-5 left-3 flex size-32 flex-col items-center justify-center rounded-pill bg-terracotta text-center text-ink ring-8 ring-carbon sm:size-36 lg:-left-8"
            >
              <Content text={highlight.value} className="font-display text-5xl sm:text-6xl" />
              <span className="mt-1 max-w-[10ch] text-xs leading-tight font-bold">{highlight.label}</span>
            </p>
          )}
        </div>

        <div
          className="animate-fade-up flex flex-col gap-3 max-lg:mt-4 sm:flex-row"
          style={delay(280)}
        >
          {sectionVisible.proyectos ? (
            <>
              <ButtonLink href="/#proyectos" variant="light">
                Ver proyectos
              </ButtonLink>
              <ButtonLink href="/#contacto" variant="outline-light" arrow={false}>
                Trabajemos juntos
              </ButtonLink>
            </>
          ) : (
            <ButtonLink href="/#contacto" variant="light">
              Trabajemos juntos
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
