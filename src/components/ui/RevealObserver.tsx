"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PENDING = "[data-reveal]:not(.is-visible), [data-reveal-tag]:not(.is-visible)";
/** Bandas a todo el ancho; los bloques con `data-surface` dentro de ellas no cuentan. */
const BANDS = "main > [data-surface], main > article > [data-surface], footer[data-surface]";
const VISIBLE_RATIO = 0.08;

/**
 * Observador único del movimiento al hacer scroll (los estilos están en globals.css):
 * - `data-reveal` y `data-reveal-tag` reciben `is-visible` al entrar en pantalla.
 *   Opcional: style={{ "--reveal-delay": "120ms" }} para escalonar.
 * - Las bandas que aún no se ven pasan por `data-band="waiting" → "changing" → "done"` para que
 *   su fondo se funda desde el color de la banda anterior.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(PENDING).forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const { intersectionRatio, boundingClientRect, target } of entries) {
          // Lo que ya salió por arriba también se da por visto (scroll rápido).
          if (intersectionRatio < VISIBLE_RATIO && boundingClientRect.top > 0) continue;
          // Dentro de una banda que aún cambia de color se espera: `finish` vuelve a observarlo.
          if (target.closest('[data-band="waiting"], [data-band="changing"]')) continue;
          target.classList.add("is-visible");
          io.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, VISIBLE_RATIO] },
    );
    const observeAll = () => document.querySelectorAll(PENDING).forEach((el) => io.observe(el));

    // ——— Bandas ———
    const bands: HTMLElement[] = [];
    const finish = (band: HTMLElement) => {
      band.dataset.band = "done";
      band.querySelectorAll(PENDING).forEach((el) => {
        io.unobserve(el);
        io.observe(el);
      });
    };
    const bandIo = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const band = target as HTMLElement;
          bandIo.unobserve(band);
          // Si se saltó hasta aquí, las anteriores ya no tienen nada que mostrar.
          for (const b of bands.slice(0, bands.indexOf(band))) {
            if (b.dataset.band !== "waiting") continue;
            bandIo.unobserve(b);
            finish(b);
          }
          if (band.dataset.band !== "waiting") continue;
          band.dataset.band = "changing";
          // Se espera al final real del fundido (no a un temporizador): el texto nunca se adelanta al color.
          Promise.allSettled(band.getAnimations().map((a) => a.finished)).then(() => {
            if (band.dataset.band === "changing") finish(band);
          });
        }
      },
      { rootMargin: "0px 0px -120px 0px" },
    );
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const all = [...document.querySelectorAll<HTMLElement>(BANDS)].filter((b) => b.offsetHeight > 0);
      const colors = all.map((b) => getComputedStyle(b).backgroundColor);
      const below = all.map((b) => b.getBoundingClientRect().top >= window.innerHeight);
      all.forEach((band, i) => {
        if (i === 0 || !below[i] || colors[i] === colors[i - 1]) return;
        band.style.setProperty("--band-from", colors[i - 1]);
        band.dataset.band = "waiting";
        bands.push(band);
        bandIo.observe(band);
      });
    }

    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      bandIo.disconnect();
      mo.disconnect();
      // El pie de página se conserva entre rutas: vuelve a su estado inicial.
      for (const band of bands) {
        delete band.dataset.band;
        band.style.removeProperty("--band-from");
      }
    };
  }, [pathname]);

  return null;
}
