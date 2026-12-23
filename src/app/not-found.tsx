import { ButtonLink } from "@/components/ui/ButtonLink";
import { sectionVisible } from "@/data/sections";

export default function NotFound() {
  return (
    <section
      aria-labelledby="error-title"
      data-surface="peach"
      className="on-color flex min-h-svh flex-col justify-center bg-peach pt-32 pb-20 text-ink"
    >
      <div className="container-site">
        <p className="eyebrow inline-flex rounded-pill bg-ink px-4 py-2 text-peach" data-reveal-tag="auto">
          Error 404
        </p>
        <h1 id="error-title" className="font-display mt-6 text-[clamp(3.5rem,14vw,11rem)] text-balance">
          Esta página no existe.
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed sm:text-xl">
          Es posible que el enlace haya cambiado. Puedes volver al inicio{sectionVisible.proyectos && " o explorar los proyectos"}.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="on-peach">
            Volver al inicio
          </ButtonLink>
          {sectionVisible.proyectos && (
            <ButtonLink href="/#proyectos" variant="secondary" arrow={false}>
              Ver proyectos
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
