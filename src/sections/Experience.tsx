import { visibleExperience } from "@/data/experience";
import { sectionIndex } from "@/data/sections";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExperienceItem } from "@/components/ExperienceItem";

export function Experience() {
  if (visibleExperience.length === 0) return null;
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      data-surface="paper"
      className="bg-tint-sand py-20 sm:py-28 lg:py-32"
    >
      <div className="container-site">
        <SectionTitle
          index={sectionIndex("experiencia")}
          eyebrow="Experiencia"
          id="experiencia-title"
          title="Recorrido profesional"
          description="Más de 5 años en agencias, trabajando con equipos creativos y cuentas de distintos sectores."
        />
        <ol className="mt-12 grid gap-4 sm:mt-16 lg:gap-5">
          {visibleExperience.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </div>
    </section>
  );
}
