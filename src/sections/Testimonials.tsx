import type { CSSProperties } from "react";
import { approvedTestimonials } from "@/data/testimonials";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialCard } from "@/components/TestimonialCard";

/** Se oculta por completo mientras no existan testimonios reales aprobados. */
export function Testimonials() {
  if (approvedTestimonials.length === 0) return null;
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-title"
      data-surface="peach"
      className="on-color bg-peach py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="container-site">
        <SectionTitle eyebrow="Testimonios" id="testimonios-title" title="Lo que dicen de mi trabajo" />
        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
          {approvedTestimonials.map((t, i) => (
            <li
              key={t.id}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as CSSProperties}
              className="md:odd:last:col-span-2"
            >
              <TestimonialCard testimonial={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
