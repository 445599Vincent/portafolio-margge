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
| P-30 | Migración técnica en rama `migracion-cloudflare`: exportación estática, imágenes optimizadas en build, formulario a Formspree, `_headers`, docs | Codex · GPT-6-Sol · high | Hecho — ya estaba en `work`; revisada como completa en P-33 |
| P-31 | Cuentas Formspree + Cloudflare | Usuario | Cancelado — reemplazado por P-34 |
| P-32 | Cambio definitivo a Cloudflare | Codex + Usuario | Cancelado — reemplazado por P-35 |
| P-33 | Terminar P-30 y adaptarlo a Vercel (ver encargo abajo); commit y push de la **rama** (no `main`) | Ejecutora · Opus (reasignada de Codex) | Verificado — integrada en `work` (`a54b878`), hecha por la ejecutora. Probado solo en local; build en Linux y comportamiento real de Vercel **sin verificar** (se comprueba en el preview, P-35). Sin push |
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
   No cambiar preset, build ni output: `vercel.json` manda sobre el panel (`framework: null`, salida `out/`), así que
   el proyecto puede aparecer como «Other». Elegir Node.js 22.x si no viene seleccionado y dejar activada la
   exposición de variables de sistema (para `VERCEL_PROJECT_PRODUCTION_URL`).
3. Variables (Production y Preview): `NEXT_PUBLIC_FORM_PROVIDER=formspree`, `NEXT_PUBLIC_FORM_ENDPOINT=<endpoint>`,
   `SITE_NOINDEX=true`. Opcional en Preview: `SHOW_PLACEHOLDERS=true`.
4. El primer deploy desde `main` todavía usa Netlify Forms (el formulario no enviará): es normal hasta P-35.

### E. Rediseño — dirección B «Bloque de color», paleta 1 «Carbón y terracota» (aprobado 2026-12-22)

Maquetas (lienzo privado del usuario): https://claude.ai/artifact/KEnLoWNH2vm1Z7xWzErA3T — artboards
«B · Paleta 1» (portada + proyectos), «Resto de la home» y «Móvil». No hay maqueta del caso de estudio ni del
menú móvil abierto. Las maquetas son la referencia de composición; los textos salen siempre de `src/data/*`.

**Cómo se trabaja este frente (planificadora + ejecutoras):** la planificadora lanza hasta 3 ejecutoras, cada una
en su worktree y su rama temporal, y audita cada entrega antes de integrarla. El usuario solo habla con la
planificadora. Codex sigue recibiendo sus encargos pegados por el usuario.

- **Rama de trabajo:** `work` (se crea desde `migracion-cloudflare`; contiene la exportación estática de P-30).
  Toda ejecutora sale de `work`; lo aceptado entra por avance rápido.
- **Checkout principal (desde 2026-12-22, noche):** `C:\Portafolio Margge` está en **`work`**, no en
  `migracion-cloudflare`. **Codex: antes de retomar P-33, `git status` limpio y `git switch migracion-cloudflare`**
  (avisar a la planificadora, porque el hub y la integración viven en `work`). Al cerrar P-33, `work` se
  rebasa o se le integra `migracion-cloudflare` con una entrega propia.
- **Rama de despliegue:** `main` (push = deploy). No se toca sin orden expresa del usuario y nunca antes de P-35.
- **Puerta para aceptar una entrega:** `npm run check` sin errores (typecheck + lint + build + tests), capturas
  headless a 1280 px y 375 px en `.capturas/<P-xx>/` (excluida de Git), sin scroll horizontal a 360 px, contraste
  AA, sitio usable sin JS y con movimiento reducido (no romper P-11, P-14, P-15).

**Tokens:** carbón `#3d3a35` (fondo principal, texto blanco) · durazno `#ffb38a` (resalte, texto tinta) ·
terracota viva `#e86a3d` (segundo acento, texto tinta) · tinta `#1f1c19` · papel `#f5f2ec` · texto secundario
`#4f4a43` · tintes `#ead9cc`, `#ffdccb`, `#e6e1d8`. Titulares: Bricolage Grotesque 700–800; texto: DM Sans.
Fichas con radio 24–28 px, botones y etiquetas en píldora, retrato en arco.

| Id | Entrega | Archivos | Agente · modelo | Depende de | Estado |
|---|---|---|---|---|---|
| P-40 | Base visual: tokens, tipografías con `next/font`, utilidades (`font-display`, `eyebrow`, `.ph`), botones y títulos de sección. El sitio debe quedar coherente aunque las secciones aún tengan la composición anterior | `globals.css`, `layout.tsx`, `components/ui/*` | Ejecutora · Opus | — | Verificado — integrada en `work` (`1c482f4`). Acento de texto `#8f3413` (terracota oscurecida) pendiente de visto bueno del usuario |
| P-41 | Navbar (píldoras, menú móvil) + Hero (nombre como titular, etiqueta de cargo, retrato en arco sobre durazno, insignia «+5») | `components/layout/Navbar.tsx`, `sections/Hero.tsx` | Ejecutora · Opus | P-40 | Verificado — integrada en `work` (`50c2b1e`). A revisar por el usuario: barra siempre en píldora de tinta; el durazno enmarca la foto (para recortarla sobre durazno hace falta PNG transparente) |
| P-42 | Proyectos en mosaico (destacada 2×2 + fichas de color e imagen; las fichas sin imagen se ven terminadas) conservando el filtro `?categoria=`; fila de marcas | `sections/Projects.tsx`, `ProjectsGallery.tsx`, `Brands.tsx`, `components/ProjectCard.tsx`, `BrandLogo.tsx` | Ejecutora · Opus | P-40 | Verificado — integrada en `work` (`4a99527`). A revisar por el usuario: la primera ficha visible es siempre la grande (`featured` ya no influye); las fichas pequeñas no muestran resumen ni tipo de proyecto |
| P-43 | Sobre mí (fondo durazno, cifras en fichas), Servicios (mosaico; mantener `<details>` y `ServiceCta`), Metodología (6 pasos sobre carbón), Experiencia, Testimonios | `sections/About.tsx`, `Services.tsx`, `Process.tsx`, `Experience.tsx`, `Testimonials.tsx`, `components/ServiceCard.tsx`, `ExperienceItem.tsx`, `TestimonialCard.tsx` | Ejecutora · Sonnet | P-40 | Verificado — integrada en `work` (`dd3f2b3`), hecha por la ejecutora Opus. A revisar por el usuario: «Cuéntame tu proyecto» pasa a ser la ficha terracota que cierra Servicios; Experiencia sobre tinte arena; Testimonios sin ver renderizado en su versión final (no hay testimonios aprobados) |
| P-44 | Contacto (fondo tinta, formulario en ficha blanca), CTA final, Footer, 404 | `sections/Contact.tsx`, `ContactForm.tsx` (sin cambiar su lógica), `FinalCTA.tsx`, `components/CTA.tsx`, `SocialLinks.tsx`, `layout/Footer.tsx`, `app/not-found.tsx` | Ejecutora · Sonnet | P-40 | Verificado — integrada en `work` (`12b63c7`), hecha por la ejecutora Opus. CTA terracota, Contacto tinta con ficha blanca, footer carbón, 404 durazno. Antes de publicar: sin proveedor de formulario configurado, el visitante ve «[Configurar NEXT_PUBLIC_FORM_PROVIDER…]» (ya ocurría; P-34) |
| P-45 | Caso de estudio en el nuevo lenguaje. Sin maqueta: la ejecutora propone y manda capturas antes de cerrar | `sections/case-study/*`, `app/proyectos/[slug]/page.tsx` | Ejecutora · Opus | P-41, P-42 | Verificado — integrada en `work` (`c48f534`). **Pendiente de visto bueno del usuario** (sin maqueta): cabecera con el color y número de la ficha del proyecto, cartel de color si no hay portada, galería sin archivo con el motivo del arco, mosaico 2×2 de bloques, Participación sobre carbón (ficha clara de colaboración + ficha durazno de responsabilidad + equipo aparte), resultados no verificados con borde discontinuo, Aprendizajes en banda durazno |
| P-46 | Movimiento moderado: elevación y cambio de color en fichas, entrada de etiquetas, cambio de fondo entre secciones; solo CSS o JS mínimo | `globals.css`, `components/ui/RevealObserver.tsx` y lo imprescindible | Ejecutora · Opus | P-41 a P-45 | Verificado — integrada en `work` (`7f08a8f`). Fichas que se elevan y cambian de color (`tile-hover` + variante `raised:`), etiquetas con rebote (`tag-pop`), insignia «+5» con giro único, cambio de fondo por banda (`data-band`). Pendiente de que el usuario lo vea en movimiento |
| P-47 | Imágenes sociales e icono a la nueva paleta y tipografía; re-QA final (360 px, consola, Lighthouse ≥ 95) | `app/opengraph-image.tsx`, `twitter-image.tsx`, `icon.svg` | Ejecutora · Opus (reasignada de Codex el 2026-12-23) | P-46 | Verificado — integrada en `work` (`0b95c84`). Performance móvil sin cumplir de forma estable (78–99 en local); repetir sobre el sitio publicado |

Orden: P-40 sola → P-41, P-42 y P-43 en paralelo (archivos disjuntos) → P-44 y P-45 → P-46 → P-47.

**Movimiento (orden del usuario, 2026-12-22: «recuerda agregarle las animaciones también que llevará»):** P-46 es
obligatoria, no recortable: fichas que se elevan y cambian de color al pasar el cursor, etiquetas que rebotan al
entrar, cambio de color de fondo entre secciones. Nivel moderado, solo CSS o JS mínimo, con
`prefers-reduced-motion` y sin JS funcionando. P-41 a P-45 dejan ya sus estados de hover y foco y los ganchos
de entrada (`data-reveal`, `data-reveal-tag` en etiquetas e insignias, `data-surface="<color>"` en cada
`<section>`), para que P-46 no rehaga marcado. La auditoría de P-46 comprueba el movimiento en headless (estado
inicial, final y variante con movimiento reducido).

Pendiente del usuario: valores de la identidad personal de Margge (colores, tipografías, logo). Si llegan,
se ajustan los tokens de P-40 con un encargo corto; no bloquea.

#### Cómo retomar (planificadora)

Leer esta sección E y `AGENTS.md`. La planificadora-auditora es única; avisa a la sesión cabeza y esta al usuario.
Ciclo por entrega: reporte → `git diff work..<rama>` → `npm run check` en el worktree → capturas en
`.capturas/<P-xx>/` → puerta → `git merge --ff-only` en `work` → `git push origin work` → bitácora → siguiente.
Nunca `main`, nunca desplegar, nunca `--force`, ninguna ventana visible, sin borrado recursivo de worktrees.

| Ejecutora (sesión) | Rama / worktree | Modelo | Estado | Reutilizable para |
|---|---|---|---|---|
| `p40-base-visual` (`local_f97f31d4…`) | worktree `.claude/worktrees/p40-base-visual-1fb309`; una rama por entrega (`p41-navbar-hero`, …) | Opus | Libre (worktree en `p46-movimiento`, ya integrada) | Tiene todo el contexto del rediseño: reutilizar para las correcciones que pida el usuario (rama nueva desde `work`) |

#### Bitácora del rediseño

- 2026-12-22 (noche): planificadora-auditora asume el frente. Checkout principal pasa a `work` (avance rápido a
  `34436b5`). La ejecutora de P-40 reporta a la planificadora.

- 2026-12-23 00:25: **P-40 aceptada e integrada** (`1c482f4`, avance rápido). Auditoría: diff de 8 archivos sin
  dependencias nuevas; `npm run check` OK (5/5 tests); headless propio en home y `/proyectos/proyecto-01`: sin scroll
  horizontal a 360 px, consola limpia, sin JS todo visible (formulario POST, 8 `<details>`), movimiento reducido sin
  animaciones; pares de contraste recalculados, todos AA. Capturas: `.capturas/P-40/` (4).
- 2026-12-23 00:30: P-41 encargada a `p40-base-visual` (rama `p41-navbar-hero`).
- 2026-12-23 01:05: **P-41 aceptada e integrada** (`50c2b1e`). Auditoría: solo `Navbar.tsx` y `Hero.tsx`; `npm run check`
  OK (5/5); headless propio: sin scroll a 360 px, consola limpia, sin JS y movimiento reducido correctos. Quitó el
  estado `scrolled` (la barra tiene superficie propia) y el rótulo `about.focus` del hero. Capturas: `.capturas/P-41/`
  (5 de la ejecutora + `auditoria/`). P-42 encargada a la misma ejecutora (rama `p42-proyectos`).
- 2026-12-23 01:45: **P-42 aceptada e integrada** (`4a99527`). Auditoría: solo sus 5 archivos; `npm run check` OK (5/5);
  headless propio en `/` y `/?categoria=estrategia`: sin scroll a 360 px, consola limpia, sin JS y movimiento reducido
  correctos. Capturas: `.capturas/P-42/` (6 + `auditoria/`). P-43 encargada a la misma ejecutora (rama `p43-secciones`).
- 2026-12-23 02:30: **P-43 aceptada e integrada** (`dd3f2b3`). Auditoría: 10 archivos (los suyos + bloque `/* P-43 */` en
  `globals.css`); `src/data`, `src/lib`, pruebas y dependencias intactos (sin testimonio de prueba); `npm run check` OK
  (5/5); headless propio con y sin placeholders: sin scroll a 360 px, consola limpia, 8 `<details>` visibles sin JS,
  movimiento reducido correcto. Capturas: `.capturas/P-43/` (10 + `auditoria/` y `auditoria-produccion/`).
  P-44 encargada a la misma ejecutora (rama `p44-contacto`).
- 2026-12-23 03:10: **P-44 aceptada e integrada** (`12b63c7`). Auditoría: 7 archivos; `globals.css`, `src/data`, `src/lib`,
  pruebas y dependencias intactos; en `ContactForm.tsx` solo clases y marcado; `npm run check` OK (5/5); headless propio
  en home, caso y 404: sin scroll a 360 px, consola limpia, formulario POST sin JS, movimiento reducido correcto.
  Capturas: `.capturas/P-44/` (10 + `auditoria/`). P-45 encargada a la misma ejecutora (rama `p45-caso`).
- Para P-46: con movimiento reducido, la regla global `* { transition-duration: 0.01ms }` deja títulos a tamaño
  intermedio al redimensionar (transiciona `font-size`); valorar `transition-property: none` cuidando el foco del menú.
- 2026-12-23 03:55: **P-45 aceptada e integrada** (`c48f534`), pendiente de visto bueno del usuario. Auditoría: 10 archivos
  (case-study, `page.tsx` solo composición, `ProjectCard.tsx` exporta `projectSurfaces`); `globals.css`, `src/data`,
  `src/lib`, pruebas y dependencias intactos; regla `verified` y distinción colaboración/responsabilidad conservadas;
  `npm run check` OK (5/5); headless propio en home y casos 01 y 03: sin scroll a 360 px, consola limpia, sin JS y
  movimiento reducido correctos. Cambios de comportamiento aceptados: Participación no muestra titulares vacíos en
  producción; con dos proyectos `CaseNav` enseña una sola ficha. Capturas: `.capturas/P-45/` (7 + `auditoria/`).
  P-46 encargada a la misma ejecutora (rama `p46-movimiento`).
- Para Margge (contenido): las portadas verticales se recortan mucho en 16:9; pedir imágenes horizontales.
- 2026-12-23 04:45: **P-46 aceptada e integrada** (`7f08a8f`). Auditoría: 19 archivos en `src/` (CSS, `RevealObserver` y
  ganchos); `src/data`, `src/lib`, pruebas y dependencias intactos; `npm run check` OK (5/5); headless propio sin scroll
  a 360 px y consola limpia. **Movimiento medido por fotograma:** fondo de `#metodologia` papel → carbón pasando por 25
  colores intermedios con 0 fotogramas de contenido visible sobre color intermedio (`waiting → changing → done`);
  etiqueta de servicios opacidad 0 → 1 y escala 0,5 → 1,12 → 1; ficha de proyecto en hover `translate 0 -6px`, durazno →
  tinte durazno y sombra; con movimiento reducido 0 animaciones, sin `data-band`, hover solo de color; sin JS fondos
  sólidos y nada oculto; en el caso los bloques del mosaico no actúan como bandas. Capturas: `.capturas/P-46/` (11 +
  `auditoria/`). Ramas temporales P-40 a P-45 borradas (integradas); queda `p46-movimiento` en el worktree de la
  ejecutora para reutilizarla.
- 2026-12-23: **P-47 aceptada e integrada** (`0b95c84`), hecha por la ejecutora (el usuario no usará Codex). 3 archivos:
  `opengraph-image.tsx`, `icon.svg` y `layout.tsx` (`themeColor` a carbón, hallazgo del re-QA). Auditoría: `npm run
  check` exit 0 (5/5); `out/opengraph-image` es PNG 1200×630; medición headless propia en caso y 404: 360 px sin scroll
  horizontal, consola limpia (salvo el 404 esperado), sin JS visible, movimiento reducido sin animaciones. Lighthouse
  13.9.1 (12 corridas, leídas de los JSON): Accessibility y SEO 100 en todas; escritorio Performance 100; **móvil
  Performance 78–99** (home provisional 82/86, caso 78/99, home producción 97/80; TBT 148–1013 ms, LCP 0,8–1,6 s), con
  mucha variación entre corridas del mismo build: objetivo ≥ 95 **no cumplido de forma estable**; repetir sobre el
  sitio publicado. La imagen social usa Geist engrosada, no Bricolage 800 (ImageResponse no lee woff2; haría falta
  añadir un TTF/OTF al repo). Pendientes que deja: `<title>` propio para la 404 (necesita texto), servicios «Por
  confirmar» en producción, M del icono algo empastada a 16 px. Capturas: `.capturas/P-47/`.
- 2026-12-23: **P-33 aceptada e integrada** (`a54b878`). 5 archivos: `vercel.json`, `tests/vercel-config.test.mjs`,
  `README.md`, `.env.example`, comentarios de `src/data/site.ts`; `netlify.toml`, `_headers` y `package.json` intactos.
  Auditoría: diff leído entero; `vercel.json` equivale a `_headers` (lo comprueba la prueba nueva); `npm run check`
  exit 0 (7/7). Decisión de la ejecutora, **no verificada por la planificadora**: `framework: null` + `outputDirectory:
  "out"` en vez del preset Next.js, para que Vercel publique `out/` tras el `postbuild`. **Sin verificar hasta el
  preview de Vercel (P-35):** build en Linux con Node 22, que el prefetch `__next…__PAGE__.txt` deje de dar 404 (es de
  Next en Windows, no de nuestro script), `cleanUrls`, 404 propia, `Content-Type` de las imágenes sociales y que
  `VERCEL_PROJECT_PRODUCTION_URL` llegue al build. Al quitar Netlify (P-35) se podrán retirar `netlify.toml`,
  `public/__forms.html` y el script de `layout.tsx`.
- **Estado al cierre de la noche:** P-40 a P-46 integradas en `work` (local, sin push). Falta P-47 (Codex). Visto
  bueno del usuario recibido el 2026-12-23 (lista abajo).

**Visto bueno del usuario (rediseño) — 2026-12-23: «Lo apruebo así».** Aprobados los puntos 1 a 6 tal como están
(vistos en capturas, no en vivo). El punto 7 sigue sin medir y queda para P-47.
1. P-45 entera (caso de estudio, sin maqueta) y el menú móvil abierto de P-41 (sin maqueta).
2. Acento de texto `#8f3413` (fuera de la paleta aprobada; la terracota viva no llega a AA en texto pequeño).
3. Barra de navegación siempre en píldora de tinta; retrato en arco con el durazno como marco (recortar a Margge sobre
   durazno pide un PNG/WebP transparente); el rótulo `about.focus` salió del hero.
4. Mosaico: la primera ficha visible es siempre la grande (`featured` ya no influye); fichas pequeñas sin resumen ni tipo.
5. «Cuéntame tu proyecto» como ficha terracota de Servicios; Experiencia sobre tinte arena; «+5» repetido en hero y Sobre mí.
6. Movimiento: verlo en vivo (rebote de etiquetas, giro de la insignia, fundido de fondo; con scroll muy rápido una
   banda puede verse vacía ~0,4 s).
7. Sin medir en ninguna entrega: Lighthouse (queda en P-47), otros navegadores y táctil real.
- **Aparcado 1 — lanzar ejecutoras nuevas:** el modo automático de permisos bloqueó `start_session` para P-42 y P-43
  (dos intentos, sin regla nombrada). La planificadora no lo rodea. Mientras el usuario no lo apruebe, las entregas van
  **en serie** a la única ejecutora existente: P-41 → P-42 → P-43 → P-44 → P-45 → P-46.
- **Aparcado 2 — `git push origin work`:** falla sin credenciales (`could not read Username`; el gestor de credenciales
  pide inicio de sesión interactivo). `work` queda solo en local hasta que el usuario haga el push o inicie sesión.
- **Aparcado 3 — resuelto (aprobado el 2026-12-23):** acento de texto `#8f3413` (no está en la paleta aprobada; la terracota
  viva `#e86a3d` no llega a AA como texto pequeño sobre papel y queda como relleno).
- Para P-35/P-47: el export hecho en Windows da 404 en el prefetch `__next.proyectos.$d$slug.__PAGE__.txt`
  (subcarpetas en vez de nombre con puntos). No viene del rediseño; comprobar en build Linux (Vercel).

#### Encargo P-40 (para la ejecutora)

> P-40 · Base visual del rediseño. Rama propia desde `work`; commit solo en tu rama, sin push ni merge.
> Lee `AGENTS.md` (reglas de contenido y propiedad de archivos) y la sección E de `PLAN.md` (tokens).
> 1. `src/app/globals.css`: sustituye los tokens por la paleta «Carbón y terracota» conservando los nombres de
>    variable que ya usan los componentes cuando el papel sea el mismo (`paper`, `ink`, `muted`, `line`, `accent`…)
>    y añade los nuevos (`carbon`, `peach`, `terracotta`, tintes). `font-display` pasa a Bricolage Grotesque 800 con
>    interletrado negativo; `eyebrow` y `.ph` se adaptan a la nueva paleta. Añade utilidades para ficha
>    (radio 24–28 px) y píldora.
> 2. `src/app/layout.tsx`: cambia Geist/Instrument Serif por DM Sans y Bricolage Grotesque con `next/font/google`
>    (`display: "swap"`, solo los pesos usados). No toques el script en línea que limpia `<head>` ni `Analytics`.
> 3. `src/components/ui/*`: `ButtonLink` (píldora; variantes sobre papel, carbón y durazno), `SectionTitle`
>    (titular grande en Bricolage), `Content` y `MediaFrame` si hace falta por los nuevos radios.
> 4. No rediseñes secciones: solo deben seguir viéndose correctas con la base nueva.
>
> Reglas: sin navegador, vista previa ni ventanas visibles; verificación solo headless. Sin dependencias nuevas
> en `package.json` (para capturas usa Edge headless o `npx playwright` sin instalarlo en el proyecto). No
> inventes contenido; todo texto sale de `src/data/*`. Nunca `rm -rf` ni borrado recursivo sobre carpetas de
> worktree. Si una prueba falla, corrige la aplicación, no la prueba.
>
> Cumplido cuando: `npm run check` pasa; contraste AA en cada par texto/fondo que definas (lista los pares con su
> ratio); sin scroll horizontal a 360 px; capturas de la home completa a 1280 px y 375 px en
> `C:\Portafolio Margge\.capturas\P-40\NN-<pantalla>-<ancho>.png`.
>
> Reporte corto: rama, commit, archivos, resultado de `npm run check`, pares de contraste, capturas, pendientes.

#### Encargo P-47 (reasignado a la ejecutora de Claude)

**Decisión del usuario (2026-12-23, relayada por la cabeza): «pero mo usare codex».** P-47 pasa a la ejecutora del
rediseño; para esta entrega puede editar `opengraph-image.tsx`, `twitter-image.tsx`, `icon.svg` y, si hace falta,
`src/lib/seo.ts` y `README.md` (archivos que `AGENTS.md` asigna a Codex). Los hallazgos del re-QA en archivos de
secciones los corrige ella misma si son pequeños y los lista en el reporte. P-33 a P-35 **no** se empiezan.

> P-47 · Ejecutora · Opus. Rama nueva `p47-social` desde `work` (no desde `main` ni desde
> `migracion-cloudflare`); antes, `git status` limpio. El rediseño «Carbón y terracota» (sección E de `PLAN.md`)
> ya está integrado en `work`; faltan las imágenes sociales, el icono y el re-QA.
> 1. `src/app/opengraph-image.tsx` (y `twitter-image.tsx`, que la reutiliza): 1200×630, fondo carbón `#3d3a35`,
>    nombre en blanco con peso 800, título profesional en durazno `#ffb38a`, retrato dentro de un arco (parte
>    superior semicircular) sobre durazno, como en el hero. Nombre y título desde `site`; retrato desde
>    `public/` con `fs` como hasta ahora. Sin fuentes remotas: si se quiere Bricolage Grotesque, incrustar el
>    archivo de fuente local que ya use el build; si no está disponible, sans del sistema en 800.
> 2. `src/app/icon.svg`: monograma «MJ» en tinta `#1f1c19` sobre durazno `#ffb38a`, esquinas redondeadas.
> 3. `src/lib/seo.ts`, `README.md`: solo si alguna referencia a los colores o tipografías anteriores quedó obsoleta.
> 4. Re-QA sobre el build de `work` (`SHOW_PLACEHOLDERS=true` y también sin la variable), en home y
>    `/proyectos/<slug>`: sin scroll horizontal a 360 px; consola sin errores ni avisos de hidratación; enlaces
>    y anclas sin romper; sin JS (formulario POST, `<details>` de servicios, contenido visible) y con
>    `prefers-reduced-motion: reduce` (sin animaciones ni transformaciones); contraste AA; Lighthouse móvil y
>    escritorio (objetivo ≥ 95 en Performance, Accessibility y SEO; anotar `benchmarkIndex` si la CPU es lenta).
> 5. `npm run check` sin errores. Commit `P-47: …` en la rama `p47-social`; **sin push a `main` ni merge**.
>    Los hallazgos del re-QA que toquen archivos de Claude van a «Solicitudes» en `AGENTS.md`, no se corrigen.
>
> Reglas: verificación solo headless, ninguna ventana visible; sin dependencias nuevas; no inventar contenido.
> Aceptación: imágenes 1200×630 verificadas; icono legible a 16 px; tabla de resultados del re-QA en la nota
> de la tarea; `npm run check` pasa.

---

## 5. Registro de decisiones

- Rediseño (2026-12-22): el usuario aprueba la dirección B «Bloque de color» con la paleta 1 «Carbón y terracota»
  (sección E). Se trabaja con planificadora + ejecutoras en worktrees; `work` es la rama de trabajo y `main` la de
  despliegue.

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
