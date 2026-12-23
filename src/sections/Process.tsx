import type { CSSProperties } from "react";
import { sectionIndex } from "@/data/sections";
import { process } from "@/data/process";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Process() {
  return (
    <section
      id="metodologia"
      aria-labelledby="metodologia-title"
      data-surface="carbon"
      className="on-dark bg-carbon py-20 text-paper sm:py-28 lg:py-32"
    >
      <div className="container-site">
        <SectionTitle
          dark
          index={sectionIndex("metodologia")}
          eyebrow="Metodología"
          id="metodologia-title"
          title="Un proceso detrás de cada idea"
          description="La creatividad funciona mejor con estructura. Así acompaño cada proyecto, de principio a fin."
        />
        <ol className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {process.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
            >
              <div className="group tile-hover h-full rounded-card-lg bg-ink raised:bg-[color-mix(in_oklab,var(--color-terracotta)_22%,var(--color-ink))] p-6 sm:p-8">
                <span className="font-display block text-7xl text-peach transition-colors duration-500 group-hover:text-terracotta sm:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-8 text-2xl text-white sm:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-paper/85">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
