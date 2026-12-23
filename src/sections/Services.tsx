import type { CSSProperties } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { sectionIndex } from "@/data/sections";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/content";

/** Columnas que ocupa la ficha de contacto para cerrar la última fila, según cuántos servicios sobren. */
const closingSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

export function Services() {
  if (services.length === 0) return null;
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      data-surface="paper"
      className="bg-paper py-20 sm:py-28 lg:py-32"
    >
      <div className="container-site">
        <SectionTitle
          index={sectionIndex("servicios")}
          eyebrow="Servicios"
          id="servicios-title"
          title="Cómo puedo ayudarte"
          description="Servicios como consultora independiente. Cada proyecto se adapta al momento y a los objetivos de la marca."
        />
        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
          <li
            data-reveal
            style={{ "--reveal-delay": `${(services.length % 3) * 70}ms` } as CSSProperties}
            className={cn(services.length % 2 === 0 && "sm:col-span-2", closingSpan[services.length % 3])}
          >
            <Link
              href="/#contacto"
              className="group tile-hover flex h-full min-h-60 flex-col justify-between gap-8 rounded-card-lg bg-terracotta p-6 text-ink raised:bg-ink raised:text-peach sm:p-7"
            >
              <span className="flex size-11 items-center justify-center self-end rounded-pill bg-ink text-peach transition-colors duration-500 group-hover:bg-peach group-hover:text-ink group-focus-visible:bg-peach group-focus-visible:text-ink group-active:bg-peach group-active:text-ink">
                <ArrowRight className="size-5" />
              </span>
              <span className="font-display text-4xl text-balance sm:text-5xl lg:text-4xl xl:text-5xl">
                Cuéntame tu proyecto
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
