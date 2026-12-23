import type { CSSProperties } from "react";
import type { Media } from "@/lib/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn, showPlaceholders } from "@/lib/content";

/** Colores de las piezas sin archivo: fondo y arco (el mismo motivo del retrato de la home). */
const posters = [
  { card: "on-color bg-peach text-ink", arch: "bg-terracotta" },
  { card: "on-dark bg-carbon text-paper", arch: "bg-ink" },
  { card: "on-color bg-tint-clay text-ink", arch: "bg-peach" },
  { card: "on-color bg-terracotta text-ink", arch: "bg-peach" },
];

/** Galería editorial: la primera pieza ocupa todo el ancho, el resto en dos columnas. */
export function CaseGallery({ items: all }: { items: Media[] }) {
  // En producción solo las piezas con archivo
  const items = showPlaceholders ? all : all.filter((m) => m.src);
  if (items.length === 0) return null;
  return (
    <section
      aria-labelledby="galeria-title"
      data-surface="paper"
      className="on-light bg-tint-sand py-16 text-ink sm:py-24"
    >
      <div className="container-site">
        <h2 id="galeria-title" className="font-display text-[2.75rem] sm:text-6xl" data-reveal>
          Galería
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {items.map((m, i) => {
            const wide = i === 0 && items.length !== 2;
            const poster = posters[i % posters.length];
            const aspect = wide ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[4/5]";
            return (
              <figure
                key={i}
                className={cn("min-w-0", wide && "sm:col-span-2")}
                style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as CSSProperties}
                data-reveal
              >
                {m.src ? (
                  <MediaFrame
                    media={m}
                    aspect={aspect}
                    sizes={wide ? "(min-width: 1344px) 1248px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                    className="rounded-card-lg"
                  />
                ) : (
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-card-lg p-6 sm:p-9",
                      wide ? "aspect-[4/3] sm:aspect-[5/2]" : "aspect-[4/3]",
                      poster.card,
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-[22%] top-[34%] bottom-0 rounded-t-full",
                        wide && "sm:inset-x-[33%] sm:top-[22%]",
                        poster.arch,
                      )}
                    />
                    <span className="ph relative text-sm sm:text-base">[Agregar imagen o video]</span>
                  </div>
                )}
                {m.caption && <figcaption className="mt-3 text-sm text-muted">{m.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
