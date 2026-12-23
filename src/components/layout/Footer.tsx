import Link from "next/link";
import { site } from "@/data/site";
import { visibleNavigation } from "@/data/sections";
import { getContactChannels, type ContactChannel } from "@/lib/content";
import { SocialLinks } from "../SocialLinks";
import { CurrentYear } from "../ui/CurrentYear";

const FOOTER_CHANNELS: ContactChannel["id"][] = ["email", "linkedin", "instagram"];

export function Footer() {
  return (
    <footer data-surface="carbon" className="on-dark bg-carbon text-paper">
      <div className="container-site pt-16 pb-10 sm:pt-20">
        <p className="font-display text-[clamp(3rem,13vw,9.5rem)] text-white">{site.name}</p>
        <p
          className="eyebrow mt-6 inline-flex rounded-pill bg-terracotta px-4 py-2 text-ink sm:mt-8"
          data-reveal-tag
        >
          {site.title}
        </p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_auto] md:gap-16 lg:gap-24">
          <nav aria-label="Pie de página">
            <h2 className="eyebrow text-peach">Navegación</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {visibleNavigation.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-pill border border-paper/50 px-5 font-medium transition-colors duration-300 hover:border-peach hover:bg-peach hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {getContactChannels().some((c) => FOOTER_CHANNELS.includes(c.id)) && (
            <div>
              <h2 className="eyebrow text-peach">Contacto</h2>
              <SocialLinks className="mt-5 flex-col gap-y-2!" only={FOOTER_CHANNELS} />
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/25 pt-8 text-sm text-paper/80 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. Todos los derechos reservados.
          </p>
          <p>Las marcas mencionadas pertenecen a sus respectivos propietarios.</p>
        </div>
      </div>
    </footer>
  );
}
