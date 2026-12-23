import type { CSSProperties } from "react";
import type { ProjectResult } from "@/lib/types";
import { Content } from "@/components/ui/Content";
import { cn, isHidden } from "@/lib/content";

/**
 * Resultados del proyecto. Solo los marcados como `verified` se presentan como confirmados
 * (ficha de color sólido); el resto se muestra explícitamente como pendiente de confirmar
 * (ficha de borde discontinuo, sin relleno, y etiqueta).
 */
export function CaseResults({ results: all }: { results: ProjectResult[] }) {
  const results = all.filter((r) => !isHidden(r.value) && !isHidden(r.label));
  if (results.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
      {results.map((r, i) => (
        <li
          key={i}
          data-reveal
          style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as CSSProperties}
          className={cn(
            "tile-hover flex min-w-0 flex-col items-start rounded-card-lg p-6 sm:p-9 sm:last:odd:col-span-2",
            r.verified ? "on-color bg-terracotta raised:bg-peach" : "border-2 border-dashed border-ink/60 raised:bg-white",
          )}
        >
          <Content
            text={r.value}
            as="p"
            className="font-display max-w-full text-[clamp(3.5rem,17vw,5rem)] wrap-break-word lg:text-8xl"
          />
          <Content text={r.label} as="p" className="mt-5 text-lg leading-snug font-medium" />
          {r.verified ? (
            r.source && <p className="mt-3 text-sm">Fuente: {r.source}</p>
          ) : (
            <p data-reveal-tag="" className="mt-6 rounded-pill bg-tint-peach px-4 py-1.5 text-sm font-bold text-accent">
              Pendiente de confirmar
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
