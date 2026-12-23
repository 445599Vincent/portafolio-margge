import type { CSSProperties } from "react";
import { brands } from "@/data/brands";
import { BrandLogo } from "@/components/BrandLogo";

export function Brands() {
  if (brands.length === 0) return null;
  return (
    // Sube sobre el hero con las esquinas superiores redondeadas: el carbón asoma detrás.
    <section
      aria-labelledby="marcas-title"
      data-surface="paper"
      className="relative -mt-7 rounded-t-card-lg bg-paper"
    >
      <div className="container-site grid gap-8 py-14 sm:py-20 lg:grid-cols-[18rem_1fr] lg:items-center lg:gap-16">
        <div data-reveal>
          <h2 id="marcas-title" className="font-display text-3xl text-balance sm:text-4xl">
            Marcas con las que he trabajado
          </h2>
          <p className="mt-4 max-w-xs leading-relaxed text-muted">
            Experiencia en agencia con marcas de distintos sectores.
          </p>
        </div>
        {/* De 2 a 6 marcas: dos columnas en móvil (la última se ensancha si es impar) y una fila que se reparte. */}
        <ul
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]"
          data-reveal
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >
          {brands.map((brand) => (
            <li key={brand.id} className="max-lg:odd:last:col-span-2">
              <BrandLogo brand={brand} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
