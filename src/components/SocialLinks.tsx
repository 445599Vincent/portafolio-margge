import type { ComponentType, SVGProps } from "react";
import { getContactChannels, type ContactChannel, cn } from "@/lib/content";
import { Instagram, LinkedIn, Mail, WhatsApp } from "./ui/Icons";

const icons: Record<ContactChannel["id"], ComponentType<SVGProps<SVGSVGElement>>> = {
  email: Mail,
  whatsapp: WhatsApp,
  linkedin: LinkedIn,
  instagram: Instagram,
};

type Props = {
  className?: string;
  /** Mostrar el texto además del icono. */
  showLabel?: boolean;
  only?: ContactChannel["id"][];
};

/**
 * Enlaces de contacto/redes desde site.ts.
 * Los canales aún no configurados se muestran como placeholder (sin enlace) y en producción
 * se omiten. Heredan el color del contenedor. Si no queda ningún canal, no se renderiza nada.
 */
export function SocialLinks({ className, showLabel = true, only }: Props) {
  const channels = getContactChannels().filter((c) => !only || only.includes(c.id));
  if (channels.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-3", className)}>
      {channels.map((c) => {
        const Icon = icons[c.id];
        const inner = (
          <>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-pill border border-current">
              <Icon className="size-[18px]" />
            </span>
            {showLabel ? (
              <span className={c.href ? "decoration-2 underline-offset-4 group-hover:underline" : "ph"}>{c.display}</span>
            ) : (
              <span className="sr-only">{c.label}</span>
            )}
          </>
        );
        return (
          <li key={c.id}>
            {c.href ? (
              <a
                href={c.href}
                target={c.id === "email" ? undefined : "_blank"}
                rel={c.id === "email" ? undefined : "noopener noreferrer"}
                className="group inline-flex min-h-11 items-center gap-3 rounded-pill text-base font-medium"
              >
                {inner}
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-3 text-base" title="Pendiente de configurar en src/data/site.ts">
                {inner}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
