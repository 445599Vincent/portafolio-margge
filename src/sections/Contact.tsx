import { contactContent } from "@/data/contact";
import { sectionIndex } from "@/data/sections";
import { site } from "@/data/site";
import { publishedProjects } from "@/data/projects";
import { getContactChannels, isHidden, isPlaceholder } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SocialLinks } from "@/components/SocialLinks";
import { Content } from "@/components/ui/Content";
import { ContactForm } from "./ContactForm";

export function Contact() {
  // Títulos para el mensaje sugerido al llegar desde un caso de estudio (null si aún es provisional)
  const projectTitles = Object.fromEntries(
    publishedProjects.map((p) => [p.slug, isPlaceholder(p.title) ? null : p.title]),
  );

  const hasChannels = getContactChannels().length > 0;
  const hasLocation = !isHidden(site.contact.location);

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      data-surface="ink"
      className="on-dark bg-ink py-20 text-paper sm:py-28 lg:py-32"
    >
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        {/* En escritorio acompaña al formulario: la columna no queda vacía aunque no haya canales. */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            index={sectionIndex("contacto")}
            eyebrow="Contacto"
            id="contacto-title"
            title={contactContent.formHeading}
            description={contactContent.formText}
            className="text-white"
            dark
          />
          {(hasChannels || hasLocation) && (
            <div className="mt-10 space-y-8 border-t border-paper/25 pt-8" data-reveal>
              {hasChannels && (
                <div>
                  <h3 className="eyebrow text-peach">Contacto directo</h3>
                  <SocialLinks className="mt-4 flex-col gap-y-2!" />
                </div>
              )}
              {hasLocation && (
                <div>
                  <h3 className="eyebrow text-peach">Ubicación</h3>
                  <Content text={site.contact.location} as="p" className="mt-3" />
                </div>
              )}
            </div>
          )}
        </div>
        <div className="on-light self-start rounded-card-lg bg-white p-5 text-ink sm:p-8 lg:p-10" data-reveal>
          <ContactForm projectTitles={projectTitles} />
        </div>
      </div>
    </section>
  );
}
