import type { Testimonial } from "@/lib/types";

const relationLabel: Record<Testimonial["relation"], string> = {
  cliente: "Cliente",
  supervisor: "Supervisor/a",
  compañero: "Colega",
  marca: "Marca",
};

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="on-light tile-hover flex h-full flex-col rounded-card-lg bg-paper p-6 text-ink raised:bg-white sm:p-9">
      <span aria-hidden className="font-display h-12 text-8xl leading-none text-terracotta sm:text-9xl">
        “
      </span>
      <blockquote className="font-display mt-6 max-w-3xl text-2xl leading-snug tracking-[-0.02em] sm:text-3xl sm:leading-snug">
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
        <span>
          <span className="block font-bold">{testimonial.author}</span>
          <span className="block text-sm text-muted">
            {testimonial.role}, {testimonial.company}
          </span>
        </span>
        <span data-reveal-tag="" className="rounded-pill bg-peach px-3 py-1 text-xs font-bold">
          {relationLabel[testimonial.relation]}
        </span>
      </figcaption>
    </figure>
  );
}
