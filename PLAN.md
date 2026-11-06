# PLAN.md — Hoja de ruta del portafolio de Margge Jiménez

Fuente única de lo que falta por hacer. La mantiene el **Planificador**; el **Ejecutor** y **Codex** solo
marcan avances (estado + nota corta) y no agregan tareas nuevas sin pasar por aquí.

Sitio: https://portafoliomargge.netlify.app (pausado; pasa a Vercel, ver sección D) · Repo:
`445599Vincent/portafolio-margge` (push a `main` = deploy).

---

## 1. Roles

| Rol | Quién | Hace | No hace |
|---|---|---|---|
| **Planificador** | Sesión de Claude "Planificador" | Define cambios con el usuario, prioriza, redacta encargos con esfuerzo y criterios de aceptación, revisa resultados | Editar código del sitio |
| **Ejecutor** | Sesión de Claude "Ejecutor" | Diseño, UI, contenido, componentes, decisiones visuales y de UX | Cambiar el plan o la prioridad |
| **Codex** | Codex | Ingeniería acotada: SEO técnico, integraciones, configuración, scripts, QA, documentación | Decisiones de diseño o de contenido |

Regla de reparto: si la tarea necesita **criterio visual o de redacción** → Ejecutor. Si está **completamente
especificada y se puede verificar con un comando o una lista** → Codex.

## 2. Niveles de esfuerzo

Cada encargo indica el esfuerzo con el que debes pedirlo. Regla: el nivel más bajo que resuelva la tarea
sin reintentos. Un reintento cuesta más que haber subido un nivel.

| Nivel | Cuándo | Ejemplos en este proyecto |
|---|---|---|
| **Bajo** | Cambio mecánico, archivo(s) indicado(s), sin decisiones | Cargar textos o datos en `src/data/*`, quitar `SITE_NOINDEX`, actualizar README, cambiar un color o un texto |
| **Medio** | Cambio acotado con alguna decisión o en 2–4 archivos | Nueva variante de una sección, ajuste responsive, agregar un proyecto con imágenes, QA con checklist |
| **Alto** | Varias capas a la vez, causa desconocida o riesgo de romper algo | Bug sin causa clara, rendimiento, integraciones (formulario, analítica, dominio), rediseño de una sección |
| **Muy alto** | Solo si "Alto" ya falló o es arquitectura | Casi nunca en este proyecto |

### Modelo + esfuerzo por nivel

| Nivel | Ejecutor (Claude Code) | Codex |
|---|---|---|
| **Bajo** | Claude **Sonnet 5.5** · esfuerzo `low` | **GPT-6-Luna** · `low` |
| **Medio** | Claude **Sonnet 5.5** · esfuerzo `medium` | **GPT-6-Sol** · `medium` |
| **Alto** | Claude **Opus 5.5** · esfuerzo `high` | **GPT-6-Sol** · `high` |
| **Muy alto** | Claude **Opus 5.5** · `xhigh` → si falla, **Fable 5.1** · `high` | **GPT-6-Astra** · `high` |
| _Planificador_ | Claude **Opus 5.5** · esfuerzo `medium` | — |

Notas:
- Claude Code arranca por defecto en esfuerzo `xhigh`: bájalo siempre según la tabla.
- Fable 5.1 cuesta ~2.5× Opus 5.5; Opus 5.5 ~2× Sonnet 5.5. Haiku 4.5 no se usa: las tareas mecánicas van a Codex.
- Codex: no usar la generación GPT-5.x (anterior). `service_tier = "priority"` consume más; dejarlo en el
  estándar salvo urgencia. Los niveles `max`/`ultra` no se usan en este proyecto.

Para ahorrar tokens:
- Un encargo = una tarea con su id (`P-xx`). No mezclar tareas en un mismo mensaje.
- Pegar el encargo tal cual: ya incluye archivos, contexto y criterio de aceptación (evita que el agente explore).
- Tareas relacionadas, en la misma conversación del agente. Tareas no relacionadas, en conversación nueva.

## 3. Flujo de trabajo

1. Usuario ↔ Planificador: se define el cambio y se agrega aquí con id, agente, esfuerzo y criterio de aceptación.
2. El Planificador entrega el encargo listo para pegar.
3. Ejecutor/Codex lo implementa, corre `npm run check`, hace commit (`P-xx: …`) y push a `main`.
4. Marca la tarea como `Hecho` aquí con una nota de una línea.
5. El Planificador revisa (diff + sitio en vivo) y la cierra o abre una corrección.

Regla de carpeta compartida: Ejecutor y Codex usan la misma carpeta. **Solo un agente trabaja a la vez**
cuando hay ramas en curso (cambiar de rama afecta a ambos). Antes de empezar: `git status` limpio y rama correcta.

Estados: `Pendiente` · `Bloqueado` (falta info del usuario o de Margge) · `En curso` · `Hecho` · `Verificado`.

---

## 4. Backlog

### A. Contenido real (depende de Margge — ver `CONTENIDO_PENDIENTE.md`)

| Id | Tarea | Agente · modelo · esfuerzo | Estado |
|---|---|---|---|
| P-01 | Datos de contacto y redes (email, WhatsApp, LinkedIn, Instagram, ciudad) en `src/data/site.ts` | Codex · GPT-6-Luna · low | Bloqueado |
| P-02 | Texto definitivo de "Sobre mí" + cifras reales (marcas, proyectos) en `src/data/about.ts` | Ejecutor · Sonnet 5.5 · low | Bloqueado |
| P-03 | Trayectoria real (agencias, cargos, periodos, cuentas) en `src/data/experience.ts` | Codex · GPT-6-Luna · low | Bloqueado |
| P-04 | Servicios confirmados (quitar los que no ofrece, descripciones, `draft:false`) en `src/data/services.ts` | Ejecutor · Sonnet 5.5 · low | Bloqueado |
| P-05 | Proyectos reales: 4–6 casos con imágenes, participación y resultados verificados (un encargo por proyecto) | Ejecutor · Sonnet 5.5 · medium | Bloqueado |
| P-06 | Marcas restantes con logo PNG transparente (o eliminar los 6 espacios provisionales) | Codex · GPT-6-Sol · medium | Bloqueado |

### B. Funcionamiento y publicación

| Id | Tarea | Agente · modelo · esfuerzo | Estado |
|---|---|---|---|
| P-10 | Verificar formulario en Netlify: "Form detection" activo, envío de prueba recibido, notificación por email configurada | Usuario (en Netlify) | Cancelado — se migra a Cloudflare + Formspree (ver P-30/31) |
| P-11 | Pruebas de robustez: sitio sin JavaScript y con "movimiento reducido" | Codex · GPT-6-Sol · medium | Hecho — QA en vivo 375/1280: movimiento reducido OK y fallos sin JS documentados en AGENTS.md. |
| P-12 | Medir rendimiento móvil en entorno calibrado (pagespeed.web.dev desde el navegador del usuario) | Usuario | Verificado — PSI móvil 99/100/100 (LCP 2.1 s, TBT 10 ms, CLS 0). Sin tareas de rendimiento. |
| P-14 | Formulario sin JavaScript: `method="POST"` + `action="/__forms.html"` + `form-name` oculto (hoy envía por GET y deja datos personales en la URL) | Ejecutor · Sonnet 5.5 · low | Hecho — `ContactForm.tsx`: `method="POST"`, `action="/__forms.html"` y `form-name` oculto; HTML del build verificado. |
| P-15 | Servicios sin JavaScript: los detalles y el CTA de cada servicio deben verse/abrirse sin JS (hallazgo media de P-11). Usar `<details>/<summary>` nativo manteniendo el diseño | Ejecutor · Sonnet 5.5 · medium | Hecho — `<details>` nativo + `ServiceCta` (cliente) para el prellenado; animación con `::details-content` si hay soporte. |
| P-13 | Lanzamiento: quitar `SITE_NOINDEX`, dominio propio, Search Console, GA4/Clarity | Codex · GPT-6-Sol · medium | Bloqueado (contenido) |

### C. Mejoras de diseño (a definir con el usuario)

| Id | Tarea | Agente · modelo · esfuerzo | Estado |
|---|---|---|---|
| P-20 | Marcas: mostrar solo las confirmadas (Cava Alta, Cedaky Mall) en una fila; quitar los 6 placeholders de `brands.ts` y adaptar `Brands.tsx` a pocas marcas | Ejecutor · Sonnet 5.5 · low | Hecho — solo Cava Alta y Cedaky Mall; fila centrada que admite 3–6 marcas. |
| P-21 | Ocultar lo incompleto en producción: en el build de producción los textos `[…]` no se muestran y las secciones 100% provisionales (proyectos, experiencia) se ocultan junto con su enlace del menú; en `npm run dev` todo sigue visible. Interruptor `SHOW_PLACEHOLDERS=true` para forzarlos | Ejecutor · Opus 5.5 · high | Hecho — en producción hoy se ven: Inicio (solo "Trabajemos juntos"), Marcas, Sobre mí (1 cifra), Servicios ("Por confirmar", sin detalles), Metodología, CTA y Contacto (sin canales ni ubicación); Proyectos y Experiencia ocultas, casos dan 404. Revisión de código OK (Planificador); verificación visual en P-32. |
| P-22 | Botón flotante de WhatsApp (discreto, accesible, solo si `site.contact.whatsapp` tiene número) | Ejecutor · Sonnet 5.5 · low | Bloqueado (número de Margge, P-01) |
| P-23 | Quitar insignia "Powered by Netlify": Project configuration → General → Powered by Netlify badge → Off | Usuario (en Netlify) | Cancelado — se deja Netlify |


### D. Migración de hosting a Vercel (decisión 2026-11-05, reemplaza Cloudflare)

Motivo: Netlify gratis (300 créditos/mes) se pausó. El usuario elige **Vercel Hobby** sabiendo que sus
condiciones prohíben el uso comercial (riesgo: pueden pausar el sitio). Por eso se **mantiene la exportación
estática** de la rama `migracion-cloudflare`: el sitio sigue siendo portable y pasar a Cloudflare Pages
sería un cambio de configuración, no de código.

| Id | Tarea | Agente · modelo · esfuerzo | Estado |
|---|---|---|---|
| P-30 | Migración técnica en rama `migracion-cloudflare`: exportación estática, imágenes optimizadas en build, formulario a Formspree, `_headers`, docs | Codex · GPT-6-Sol · high | En curso — cambios sin commit en la rama; se cierra junto con P-33 |
| P-31 | Cuentas Formspree + Cloudflare | Usuario | Cancelado — reemplazado por P-34 |
| P-32 | Cambio definitivo a Cloudflare | Codex + Usuario | Cancelado — reemplazado por P-35 |
| P-33 | Terminar P-30 y adaptarlo a Vercel (ver encargo abajo); commit y push de la **rama** (no `main`) | Codex · GPT-6-Sol · high | Pendiente |
| P-34 | Crear formulario en Formspree; en Vercel (Hobby) importar el repo de GitHub y cargar las variables (ver checklist abajo) | Usuario | Pendiente |
| P-35 | Cambio definitivo: verificar el preview de la rama en Vercel, merge a `main`, verificar `*.vercel.app` en producción, envío de prueba del formulario, desconectar Netlify del repo | Codex · GPT-6-Luna · low + Usuario | Bloqueado (P-33, P-34) |

#### Encargo P-33 (pegar a Codex)

> P-33 · Codex · GPT-6-Sol · `high`. Rama `migracion-cloudflare` (hay trabajo tuyo de P-30 sin commit:
> `output: "export"`, `image-loader.mjs`, `scripts/`, `tests/`, `public/_headers`, Formspree). El destino
> cambia de Cloudflare Pages a **Vercel** (Hobby, framework preset Next.js). Mantén la exportación estática.
> 1. Termina P-30 si quedó algo pendiente.
> 2. Vercel ignora `public/_headers`: crea `vercel.json` con las mismas cabeceras (seguridad, caché inmutable
>    de `/_next/static/*` y `/_img/*`, `Content-Type: image/png` en `/opengraph-image` y `/twitter-image`).
>    Deja `_headers` para que Cloudflare siga siendo una salida de emergencia.
> 3. Comprueba que `postbuild` (`finalize-static-export.mjs`) y `prebuild` funcionan en el build de Vercel
>    (Node 22; `sharp` como devDependency debe instalarse) y que Vercel sirve `out/` correctamente: rutas
>    `/proyectos/<slug>` sin `.html`, 404 personalizada, imágenes sociales.
> 4. `.env.example`, `src/data/site.ts` (comentario) y README: Vercel como hosting principal; con Vercel no
>    hace falta `NEXT_PUBLIC_SITE_URL` (usa `VERCEL_PROJECT_PRODUCTION_URL`). Documentar las variables de P-34
>    y Cloudflare como alternativa. `netlify.toml` se queda hasta P-35.
> 5. `npm run check` sin errores. Commit `P-33: …` y `git push -u origin migracion-cloudflare` (**no** merge a
>    `main`). Marca P-30 y P-33 como `Hecho` aquí con una nota.
>
> Aceptación: `npm run check` y `npm test` pasan; `vercel.json` válido; README explica el despliegue en Vercel.

#### Checklist P-34 (usuario)

1. Formspree: crear cuenta y formulario "contacto"; copiar el endpoint `https://formspree.io/f/…`.
2. Vercel: crear cuenta con GitHub (plan Hobby) → Add New → Project → importar `445599Vincent/portafolio-margge`.
   Framework: Next.js (detectado). No cambiar build ni output.
3. Variables (Production y Preview): `NEXT_PUBLIC_FORM_PROVIDER=formspree`, `NEXT_PUBLIC_FORM_ENDPOINT=<endpoint>`,
   `SITE_NOINDEX=true`. Opcional en Preview: `SHOW_PLACEHOLDERS=true`.
4. El primer deploy desde `main` todavía usa Netlify Forms (el formulario no enviará): es normal hasta P-35.

---

## 5. Registro de decisiones

- Sitio oculto de buscadores (`SITE_NOINDEX=true` en `netlify.toml`) hasta tener contenido real.
- Nombre correcto: **Margge** Jiménez.
- Marcas confirmadas: Cava Alta y Cedaky Mall (trabajo directo). Los proyectos de ejemplo no se asocian a marcas reales.
- Hosting (2026-11-05): se migra a **Vercel Hobby** por decisión del usuario, aceptando que sus condiciones
  prohíben el uso comercial. Mitigación: exportación estática portable; si Vercel pausa el sitio → Vercel Pro
  (20 USD/mes) o Cloudflare Pages (gratis, ya preparado con `_headers`). Antes se había elegido Cloudflare.
- P-21: servicios no confirmados se muestran con nombre + etiqueta "Por confirmar" (sin descripciones provisionales).
- P-11: sin JS se aceptan como degradación el menú móvil (contenido y footer accesibles) y los filtros (tarjetas visibles).
- Rendimiento cerrado (2026-09-30): PageSpeed móvil 99. Las cifras bajas previas eran por la CPU local.
- Netlify inyecta un comentario en `<head>`; `layout.tsx` lo elimina antes de hidratar (no quitar ese script).
