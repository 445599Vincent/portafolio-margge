"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type navigation, site } from "@/data/site";
import { cn } from "@/lib/content";
import { Close, Menu } from "../ui/Icons";
import { SocialLinks } from "../SocialLinks";

type Props = {
  /** Enlaces del menú, ya sin secciones ocultas (se calculan en el servidor). */
  items: readonly (typeof navigation)[number][];
};

export function Navbar({ items }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // El menú guarda la ruta en la que se abrió: al navegar a otra ruta queda cerrado automáticamente.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (value: boolean) => setOpenAt(value ? pathname : null);
  const [active, setActive] = useState<string>("inicio");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sección activa (scrollspy) en la home
  useEffect(() => {
    if (!isHome) return;
    const sections = items
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome, items]);

  // Menú móvil: bloquear scroll, cerrar con Escape y gestionar el foco
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (id: string) => isHome && active === id;

  return (
    // La barra tiene superficie propia (tinta): se lee igual sobre carbón, papel o color, y también sin JS.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Principal"
        className="on-dark pointer-events-auto relative z-10 mx-auto flex h-16 max-w-[82rem] items-center justify-between rounded-pill border border-paper/15 bg-ink pr-2.5 pl-6 text-paper"
      >
        <Link
          href="/#inicio"
          className="font-display inline-flex min-h-11 items-center rounded-pill text-2xl transition-colors duration-300 hover:text-peach"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive(item.id) ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-pill px-4 text-sm transition-colors duration-300",
                  item.id === "contacto" && "ml-2 px-6 font-bold",
                  isActive(item.id)
                    ? "bg-peach text-ink"
                    : item.id === "contacto"
                      ? "bg-terracotta text-ink hover:bg-paper"
                      : "text-paper/85 hover:bg-paper/15 hover:text-paper",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-pill bg-peach text-ink transition-colors duration-300 hover:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
      </nav>

      {/* Menú móvil: panel de color a pantalla completa, por debajo de la barra */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        className={cn(
          "on-color pointer-events-auto fixed inset-0 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-peach px-3 pt-24 pb-8 text-ink duration-500 sm:px-6 lg:hidden",
          // Al abrir, la visibilidad cambia al instante (permite mover el foco); al cerrar, espera al fade.
          open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]",
        )}
      >
        {/* Sin transición propia: con movimiento reducido retrasaría la visibilidad heredada y el enlace no recibiría el foco. */}
        <ul className="transition-none">
          {items.map((item, i) => (
            <li
              key={item.id}
              className={cn(
                "transition-[opacity,transform] duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            >
              <Link
                href={item.href}
                aria-current={isActive(item.id) ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "font-display flex w-fit max-w-full items-center rounded-pill px-5 pt-2 pb-3 text-[clamp(2.25rem,11vw,3.75rem)] transition-colors duration-300",
                  isActive(item.id) ? "bg-ink text-peach" : "hover:bg-terracotta",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-5 border-t-2 border-ink pt-5">
          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
