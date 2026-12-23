import type { CSSProperties } from "react";
import type { Service } from "@/lib/types";
import { Content } from "./ui/Content";
import { Plus } from "./ui/Icons";
import { ServiceCta } from "./ServiceCta";
import { cn, visibleTexts } from "@/lib/content";

type Props = { service: Service; index: number };

/** Colores que se alternan. Son cuatro para que no coincidan vecinas en dos ni en tres columnas. */
const surfaces = [
  "on-color bg-tint-clay text-ink raised:bg-tint-peach",
  "on-dark bg-carbon text-paper raised:bg-ink",
  "on-color bg-peach text-ink raised:bg-tint-peach",
  "on-color bg-tint-sand text-ink raised:bg-tint-clay",
];

/** Servicio en una ficha expandible: <details> nativo, accesible y funcional sin JavaScript. */
export function ServiceCard({ service, index }: Props) {
  const details = visibleTexts(service.details);
  return (
    <li data-reveal style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties}>
      <details
        className={cn(
          "service-details group/details tile-hover h-full rounded-card-lg",
          // El foco se dibuja alrededor de la ficha completa, no solo del resumen.
          "has-[summary:focus-visible]:outline-3 has-[summary:focus-visible]:outline-offset-4 has-[summary:focus-visible]:outline-accent",
          surfaces[index % surfaces.length],
        )}
      >
        <summary className="service-summary min-h-60 cursor-pointer rounded-card-lg p-6 focus-visible:outline-none sm:p-7">
          <span className="flex items-center justify-between">
            <span aria-hidden className="text-sm font-bold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex size-11 items-center justify-center rounded-pill border-2 border-current transition-transform duration-500 group-open/details:rotate-45">
              <Plus className="size-5" />
              <span className="sr-only">
                <span className="group-open/details:hidden">Ver más</span>
                <span className="hidden group-open/details:inline">Cerrar</span>
              </span>
            </span>
          </span>
          <h3 className="font-display mt-8 text-[1.75rem] leading-[1.05] text-balance sm:text-3xl">
            {service.name}
          </h3>
          {service.draft && (
            <span
              data-reveal-tag=""
              className="mt-4 block w-fit rounded-pill border border-current/45 px-3 py-1 text-xs font-bold"
            >
              Por confirmar
            </span>
          )}
          <Content text={service.description} className="mt-4 block leading-relaxed" />
        </summary>

        <div className="px-6 pb-6 sm:px-7 sm:pb-7">
          {details.length > 0 && (
            <ul className="mb-6 space-y-2 border-t border-current/25 pt-5 text-[0.95rem]">
              {details.map((d, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] h-0.5 w-3 shrink-0 bg-current" />
                  <Content text={d} />
                </li>
              ))}
            </ul>
          )}
          <ServiceCta projectType={service.projectType} serviceName={service.name} />
        </div>
      </details>
    </li>
  );
}
