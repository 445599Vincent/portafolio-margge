import type { CSSProperties } from "react";
import { sectionIndex } from "@/data/sections";
import { about } from "@/data/about";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Content } from "@/components/ui/Content";
import { cn, isHidden } from "@/lib/content";

export function About() {
  const stats = about.stats.filter((s) => !isHidden(s.value));
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-title"
      data-surface="peach"
      className="on-color bg-peach py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="order-2 lg:order-1" data-reveal>
            <MediaFrame
              media={about.photo}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              label="[Agregar fotografía de Margge]"
              // Encuadre más cerrado que en el hero, para no repetir la misma toma.
              // Si se agrega una segunda fotografía, se puede quitar.
              imgClassName="scale-[1.3] origin-[50%_18%]"
              className="max-w-md rounded-card-lg lg:sticky lg:top-28 lg:max-w-none"
            />
          </div>

          <div className="order-1 lg:order-2">
            <SectionTitle index={sectionIndex("sobre-mi")} eyebrow="Sobre mí" title={about.heading} id="sobre-mi-title" />
            <div className="mt-10 space-y-5 text-lg leading-relaxed" data-reveal>
              {about.paragraphs.map((p, i) => (
                <Content key={i} text={p} as="p" />
              ))}
            </div>

            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Áreas de enfoque">
              {about.focus.map((f) => (
                <li
                  key={f}
                  data-reveal-tag=""
                  className="rounded-pill border-2 border-ink px-4 py-1.5 text-sm font-bold"
                >
                  {f}
                </li>
              ))}
            </ul>

            {/* Cifras en fichas: en móvil van de dos en dos y, si son impares, la primera ocupa todo el ancho. */}
            {stats.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] sm:gap-4">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={cn(
                      "tile-hover flex min-w-0 flex-col justify-end rounded-card p-5 sm:p-6",
                      i === 0 ? "on-dark bg-carbon text-paper raised:bg-ink" : "on-light bg-paper text-ink raised:bg-white",
                      i === 0 && stats.length % 2 === 1 && "max-sm:col-span-2",
                    )}
                    data-reveal
                    style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
                  >
                    <dt className="order-2 mt-3 text-sm leading-snug">{s.label}</dt>
                    <Content
                      text={s.value}
                      as="dd"
                      className={cn(
                        "font-display order-1",
                        i === 0 ? "text-6xl text-peach sm:text-7xl" : "text-4xl sm:text-6xl",
                      )}
                    />
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
