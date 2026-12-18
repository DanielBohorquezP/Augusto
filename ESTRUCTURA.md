# Guía de estructura del proyecto — augusto-ruiz-org

Stack: **Next.js 14 (App Router) + TypeScript + Tailwind CSS**

---

## Mapa rápido — "¿Dónde edito X?"

| Quiero editar... | Archivo(s) a abrir |
|---|---|
| Texto de la página de inicio | `app/page.tsx` + secciones en `components/sections/` |
| Hero (título, subtítulo, CTA) | `components/sections/HeroSection.tsx` |
| Estadísticas (años, proyectos...) | `components/sections/StatsSection.tsx` |
| Servicios en zigzag (imagen + estadística + CTA) | `components/sections/ServicesSection.tsx` |
| Testimonios | `components/sections/TestimonialsSection.tsx` |
| Carrusel reutilizable | `components/Carousel.tsx` (testimonios y secciones de `/recursos`) |
| Situaciones / «Por qué me buscan las empresas» (selector interactivo; sin uso, quitada de la home el 2026-11-03) | `components/sections/ParaQuienSection.tsx` |
| Cómo trabajo (proceso en 4 pasos); ya NO se usa en la home, se conserva el componente | `components/sections/ComoTrabajoSection.tsx` |
| Banner PRIME-10 (sin uso, quitado de la home el 2026-11-03) | `components/sections/Prime10Banner.tsx` |
| Preview de blog en home | `components/sections/BlogPreviewSection.tsx` |
| Afiliaciones (logos) | `components/sections/AffiliationsSection.tsx` |
| CTA final de home | `components/sections/CTASection.tsx` |
| Carrusel de logos por servicio (justo bajo el hero de las 3 páginas de servicio y de `/docencia`; 2026-11-03) | `components/sections/ServiceLogosCarousel.tsx`; listas en `lib/service-logos.ts` (`logosBeneficiosTributarios`, `logosEvaluacionFinanciera`, `logosCapacitacionIA`, `logosDocencia`); imágenes WebP recortadas en `public/logos/servicios/<slug>.webp` (la home `LogosCarousel` también las usa: tiene los 13 originales + todos los de servicios/docencia); en `ServicioDetalle` es la prop opcional `logos` (con ella la tarjeta de `AutoridadConsultor` deja de solaparse con el hero: `solapado={false}`) |
| Plantilla de las 3 páginas de servicio | `components/sections/ServicioDetalle.tsx` — props en `ServicioDetalleProps` (incl. `hechos`, `lead`, `clave`, `seccionExtra` para la sección OxI); orden: hero, `AutoridadConsultor` (bg-muted), "Qué incluye y cómo funciona" (`pasos`, `pasosIntro`, `destacado`; reemplazó a `incluye`/`metodologia`/`incluyeNota`), "El problema" (con `problemaCta` y botón de WhatsApp), `seccionExtra`, `comparativa`, FAQ; `comparativa` es una cuadrícula de 2 columnas, opcional, con `etiquetas`, `pasosTitulo`, `pasos` y `cta` obligatorios dentro, y hoy la usan beneficios tributarios y evaluación financiera; `articulosRelacionados` (slugs de `content/blog/`, opcional; se muestran máximo 3, los primeros que existan) pinta el bloque "Artículos relacionados" tras las FAQ y omite en silencio los slugs que no existen, así que se pueden listar posts aún sin publicar |
| **Publicar un artículo nuevo** | `content/blog/COMO-PUBLICAR.md` — instrucciones para Claude |
| **Artículos del blog** | `content/blog/*.md` — un archivo por artículo |
| **Fotos de los artículos** | `public/blog/<slug>.jpg` — se declara en el frontmatter con `image` + `imageAlt`; sale en la tarjeta y en el hero del post |
| Página de blog (grid de previews) | `app/blog/page.tsx` — muestra tarjetas (título, imagen, extracto, botón) que enlazan a cada artículo |
| Tarjeta de preview en el grid | `components/BlogPostCard.tsx` |
| Página individual de artículo (URL propia, para Google) | `app/blog/[slug]/page.tsx` |
| Filtro por categoría de blog (query param, misma página) | `app/blog/page.tsx` — `?categoria=slug` |
| Renderizador del cuerpo del artículo | `components/PostBody.tsx` — usado en el feed y en la página individual |
| Cargador/parser de artículos | `lib/posts.ts` |
| Imagen OG automática por artículo | `app/blog/[slug]/opengraph-image.tsx` |
| Imagen OG por defecto del sitio | `app/opengraph-image.tsx` |
| Íconos de marca (pestaña, Android, iOS) | `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` |
| Página Sobre mí | `app/sobre-augusto-ruiz/page.tsx` |
| Página Servicios | `app/servicios/page.tsx` — arrays `services`, `process`, `criterios` (cómo evaluar una consultoría) y `faqs` (11 preguntas; alimentan el `FAQPage` schema) |
| Página PRIME-10 | `app/prime-10/page.tsx` |
| Página Docencia | `app/docencia/page.tsx` |
| Página Medios | `app/medios/page.tsx` |
| Página Recursos | `app/recursos/page.tsx` — datos en `lib/recursos.ts` (sección, título, autor, descripción, URL, idioma, acceso); enlaces a revisar cada 6 meses |
| Página Contacto | `app/contacto/page.tsx` |
| **Número de WhatsApp (todo el sitio)** | `lib/site.ts` — un solo lugar para cambiarlo |
| Botón flotante de WhatsApp | `components/WhatsAppButton.tsx` — montado en `app/layout.tsx` |
| Formulario de contacto | `components/ContactForm.tsx` |
| Formulario newsletter | `components/NewsletterForm.tsx` |
| **Descarga de la guía PRIME-10 (modal con formulario previo)** | `components/GuideDownloadButton.tsx` (nombre, cargo, correo corporativo, empresa → correo a proyectos@augustoruiz.org). Lista de dominios gratuitos bloqueados: `lib/email-domains.ts` |
| Navbar (menú) | `components/Navbar.tsx` |
| Footer | `components/Footer.tsx` |
| SEO global (title, description, keywords) | `app/layout.tsx` |
| SEO por página | Cada `app/[ruta]/page.tsx` — busca `export const metadata` |
| Schema.org (datos estructurados) | `lib/schema.ts` |
| **Enlaces internos dentro de textos de datos** | `lib/inline-text.tsx` — escribe `[texto](/ruta)` en cualquier string de FAQ, intro de servicio, descripción de tarjeta o timeline y se renderiza como enlace |
| **Fecha de última modificación por ruta** | `lib/routes.ts` — fuente única: alimenta el `<lastmod>` del sitemap y el label visible `<LastUpdated>`. Actualízala al publicar un cambio de contenido real |
| Foto de perfil | `public/profile-photo.jpg` — reemplazar con mismo nombre (optimizada, ~75 KB). Recortada el 2026-10-14 (864x1088) para quitar la marca de agua de Gemini; es la misma toma que el hero (`profile-photo-cutout.png`) y la que declara el schema `Person` |
| Colores, fuentes, estilos globales | `tailwind.config.ts` + `app/globals.css` |
| API formulario de contacto (→ Web3Forms) | `app/api/contact/route.ts` |
| API descarga de la guía (valida correo corporativo + respaldo en Sheets) | `app/api/guide-download/route.ts` |
| API newsletter (→ Google Sheets) | `app/api/newsletter/route.ts` |
| **Guía de integraciones** (Sheets, Web3Forms, WhatsApp) | `docs/INTEGRACIONES.md` |
| **Calendario de contenido del blog** | `docs/PLAN-CONTENIDO-BLOG.md` |
| **Mapa de keywords** (clústeres UPME/ANLA y rechazos CNBT) | `docs/MAPA-KEYWORDS-UPME-RECHAZOS.md` |
| **Estrategia de posicionamiento #1 en Colombia** (qué términos perseguir, plan por fases) | `docs/ESTRATEGIA-POSICIONAMIENTO-COLOMBIA.md` |
| **Reporte mensual de desempeño (PDF para Augusto)** | `.claude/skills/reporte-mensual/SKILL.md` — pide "el reporte de [mes]" y Claude lo genera desde los CSVs de Search Console + GA4. Datos del mes en `ejemplos/*.json` |
| Sitemap | `app/sitemap.ts` |
| Robots.txt | `app/robots.ts` |
| llms.txt (visibilidad en IAs) | `public/llms.txt` — índice corto, Markdown válido: H1 + blockquote + enlaces `[texto](url)`. El contenido largo de preguntas y respuestas vive en `public/llms-full.txt` |

---

## Blog — cómo funciona

**El blog expone un feed RSS en `/blog/feed.xml` (`app/blog/feed.xml/route.ts`, estático, derivado de `content/blog/`).**

**El blog tiene 21 artículos publicados al 2026-11-16** (la tabla lista solo algunos de Beneficios Tributarios; el sexto es `monte-carlo-ia-generativa-lecciones-proyectos-innovacion`) en `content/blog/`:

| Slug | Categoría | Publicado |
|---|---|---|
| `que-es-un-beneficio-tributario-colombia` | Beneficios Tributarios | 2026-08-10 |
| `beneficios-tributarios-idi-america-latina-comparativo` | Beneficios Tributarios | 2026-08-11 |
| `credito-fiscal-idi-amortizacion-colombia` | Beneficios Tributarios | 2026-09-08 |
| `como-estructurar-proyecto-idi-beneficios-tributarios-colombia` | Beneficios Tributarios | 2026-09-08 |
| `como-acceder-beneficios-tributarios-idi-colombia-pasos-practicos` | Beneficios Tributarios | 2026-10-05 |
| `beneficios-tributarios-ambientales-colombia-paso-a-paso` | Beneficios Tributarios | 2026-10-05 |
| `indicadores-financieros-evaluar-proyecto-innovacion-colombia` | Evaluación Financiera | 2026-10-07 |
| `desafios-adopcion-ia-generativa-empresas-colombianas` | IA Generativa | 2026-10-07 |
| `tasa-interna-de-retorno-tir-que-es-y-por-que-falla-en-innovacion` | Evaluación Financiera | 2026-10-07 |
| `analisis-de-sensibilidad-que-es-y-como-hacerlo` | Evaluación Financiera | 2026-10-07 |
| `simulacion-monte-carlo-evaluacion-innovacion` | Evaluación Financiera | 2026-10-10 |
| `que-es-transferencia-tecnologica-empresas` | Consultoría | 2026-10-10 |
| `metodologias-de-innovacion-empresas` | Metodología | 2026-10-10 |
| `gestion-de-la-innovacion-sistema-empresa-tecnologica` | Metodología | 2026-10-10 |
| `asesoria-proyectos-innovacion-colombia-donde-buscar` | Consultoría | 2026-10-10 |
| `como-financiar-proyecto-innovador-colombia` | Financiación | 2026-10-10 |
| `simulacion-monte-carlo-que-es-y-cuando-usarla` | Evaluación Financiera | 2026-10-07 |

Ver `content/COMO-PUBLICAR.md` para el flujo de publicación.

### Flujo de publicación (usuario → Claude)

El usuario envía a Claude **el título y el texto** del artículo (y opcionalmente la
categoría). Claude se encarga de todo: elegir el slug con la keyword, redactar
`excerpt`/`metaDescription`, formatear el cuerpo en Markdown, poner la fecha, correr el
build y verificar en preview antes de dar por publicado. El detalle completo de este
flujo está en **`content/blog/COMO-PUBLICAR.md`**.

### Dónde se ve el contenido

- **`/blog`** — feed con el **contenido completo de todos los artículos**, uno debajo
  del otro, sin necesidad de hacer clic para leerlos. El título de cada uno enlaza a su
  URL propia.
- **`/blog?categoria=slug`** — mismo feed completo, filtrado por categoría (query param, no ruta propia).
- **`/blog/[slug]`** — la página individual del artículo. Esta es la URL que se indexa
  en Google (tiene su propio canonical, schema Article e imagen OG) — el feed de
  `/blog` existe para que el visitante pueda leer todo sin salir de la página, pero el
  posicionamiento por keyword ocurre en la página individual.

### Los artículos viven en archivos Markdown

Un archivo `.md` por artículo en **`content/blog/`**. No hay CMS ni base de datos. El
nombre del archivo es el slug: `content/blog/mi-articulo.md` → `augustoruiz.org/blog/mi-articulo`.

### Para agregar un artículo nuevo

Crea `content/blog/slug-con-keyword.md` y listo — aparece automáticamente en el feed de
`/blog`, en su categoría, en el sitemap, con su imagen OG y su schema Article.
**No hay que tocar ningún otro archivo.**

### Formato del archivo

```markdown
---
title: "Título del artículo con keyword principal"
category: "Consultoría"
excerpt: "Resumen corto (aparece en el listado del blog)."
metaDescription: "Texto para Google, 150-160 caracteres (opcional, si omites usa excerpt)."
titleNoSuffix: true   # opcional: el <title> queda sin " | Augusto Ruiz"
date: "2025-06-01"
dateModified: "2025-07-01"   # opcional — solo si actualizaste el artículo
readTime: "8 min"            # opcional — se calcula solo si lo omites
featured: true               # opcional — solo un artículo destacado a la vez
---

Párrafo de introducción en texto normal.

## Título de sección (H2 — alimenta la tabla de contenidos automáticamente)

### Subtítulo (H3)

Listas con guiones:

- Primer punto
- Segundo punto

**Título opcional de la lista:**
- La línea en negrilla justo antes de la lista se vuelve su encabezado

:::destacado Etiqueta del recuadro
Texto de la caja destacada (borde azul a la izquierda).
:::

:::cta
heading: ¿Listo para empezar?
text: Descripción del llamado a la acción.
primary: /contacto | Agendar consulta
secondary: /servicios | Ver servicios
:::

:::servicio
heading: ¿Su empresa ya calificaría?
text: Descripción corta del servicio relacionado con esta sección del artículo.
image: /images/servicios-beneficios-tributarios.jpg
imageAlt: Descripción real de la foto
badge: 93% DE APROBACIÓN
cta: /servicios/beneficios-tributarios-innovacion | Solicitar evaluación
- Primer punto del checklist
- Segundo punto del checklist
:::
```

Notas:
- **`:::servicio`** es la tarjeta oscura de dos columnas (checklist + botón + imagen
  con insignia) que ofrece el servicio relacionado con el artículo — se reparten 2 por
  post a lo largo del cuerpo, además del `:::cta` final. Detalle completo en
  `content/COMO-PUBLICAR.md`, sección "Sección de servicio". **Excepción:**
  `que-es-un-beneficio-tributario-colombia` no lleva ninguno desde 2026-09-24, por ser una
  guía informativa que cayó en Google (ver CONTEXTO-PROYECTO.md, sección 12).
- La **tabla de contenidos** se genera sola con los títulos `##` (con enlaces ancla) — solo en la página individual, no en el feed (para no duplicar anclas entre artículos).
- El **tiempo de lectura** se calcula solo si no pones `readTime`.
- Las **categorías** se filtran en `/blog?categoria=slug` (query param sobre la misma página, no páginas propias).
- La **imagen OG** (vista previa al compartir) se genera sola a partir del título y la categoría — no hay que crear ninguna imagen.
- Todo artículo debe cerrar con un bloque `:::cta`. El canal principal es WhatsApp: usa `primary: https://wa.me/573005348153?text=... | Escribir por WhatsApp` (enlaces que empiezan por `http` se abren en pestaña nueva automáticamente).

### Para marcar un artículo como destacado en home

Cambia `featured: true` en el artículo que quieras destacar. Solo debería haber uno con `featured: true` a la vez.

---

## SEO — dónde editar cada cosa

### Metadatos globales (aplican a todo el sitio)
→ `app/layout.tsx` — objeto `metadata` al inicio del archivo  
Edita aquí: title por defecto, description global, keywords, Open Graph, Twitter Card.

### Metadatos por página
→ Cada `app/[ruta]/page.tsx` tiene su propio `export const metadata`  
Ejemplo: para cambiar el title de la página de servicios, abre `app/servicios/page.tsx` y edita el objeto `metadata`.

### Schema.org (datos estructurados para Google y IAs)
→ `lib/schema.ts`  
- `personSchema` — datos de Augusto como persona
- `websiteSchema` — datos del sitio web
- `professionalServiceSchema` — servicios profesionales
- `articleSchema()` — función usada en cada artículo del blog (`@id` `…/blog/{slug}#article`, `image` como `ImageObject` 1200×630)
- `faqSchema()` — para agregar preguntas frecuentes
- `breadcrumbSchema()` — migas de pan
- `courseListSchema()` — un `Course` por cada curso dictado, usado en `/docencia`

Todos se inyectan vía `<SchemaScript>`, que los emite en **un solo bloque `@graph`**
por documento (no un `<script>` por schema).

### Sitemap
→ `app/sitemap.ts` — los posts y páginas de categoría se derivan automáticamente de
`content/blog/`; las rutas estáticas (páginas que no son de blog) están en un array
`staticRoutes` que hay que actualizar a mano al crear una página nueva. Checklist SEO
completa para páginas/posts nuevos: **`CONTEXTO-PROYECTO.md`, sección 8.1**.

---

## Componentes reutilizables

| Componente | Ubicación | Se usa en |
|---|---|---|
| `Navbar` | `components/Navbar.tsx` | Todas las páginas (via layout) |
| `Footer` | `components/Footer.tsx` | Todas las páginas (via layout) |
| `WhatsAppButton` | `components/WhatsAppButton.tsx` | Botón flotante — todas las páginas (via layout) |
| `SchemaScript` | `components/SchemaScript.tsx` | Layout global — inyecta JSON-LD |
| `ContactForm` | `components/ContactForm.tsx` | `app/contacto/page.tsx` |
| `GuideDownloadButton` | `components/GuideDownloadButton.tsx` | `app/prime-10/page.tsx` (hero) |
| `NewsletterForm` | `components/NewsletterForm.tsx` | Varias páginas |
| `PostBody` | `components/PostBody.tsx` | Renderiza el cuerpo Markdown parseado (página individual del artículo) |
| `BlogPostCard` | `components/BlogPostCard.tsx` | `/blog`, `/blog?categoria=slug` y `BlogPreviewSection` (homepage) — tarjeta de preview: título, imagen, extracto y botón "Leer más". Prop `headingLevel` (`h2` por defecto; el home usa `h3`) |

---

## Contáctame por WhatsApp — canal principal de conversión

Todos los CTA de "contáctame" del sitio (hero, servicios, PRIME-10, CTA final de home,
contacto, botón flotante) abren un chat de WhatsApp en vez de llevar al formulario. El
formulario de `/contacto` se conserva como alternativa para quien prefiera escribir por
correo.

**Para cambiar el número:** edita la constante `WHATSAPP_NUMBER` en `lib/site.ts` — se
actualiza en todo el sitio automáticamente.

---

## Variables de entorno

Copia `.env.local.example` a `.env.local` y rellena los valores:

```
cp .env.local.example .env.local
```

- `GOOGLE_SHEETS_WEBHOOK_URL` — a dónde se envían los correos del newsletter (Google Sheets)
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — servicio de envío de correo del formulario de contacto (ligada a `proyectos@augustoruiz.org`). Es `NEXT_PUBLIC_` porque el envío ocurre desde el navegador, no desde el servidor: el plan gratuito de Web3Forms bloquea peticiones server-to-server
- `GOOGLE_SHEETS_CONTACT_WEBHOOK_URL` — respaldo opcional: guarda cada envío del formulario de contacto como fila en Google Sheets (hoja aparte de la del newsletter)

Pasos de configuración completos (crear la hoja, el Apps Script, la cuenta Web3Forms) en
**`docs/INTEGRACIONES.md`**.

---

## Comandos útiles

```bash
npm run dev      # servidor local en localhost:3000
npm run build    # compilar para producción
npm run start    # correr la build de producción
```

---

## Estructura de carpetas completa

```
augusto-ruiz-org/
├── app/                        # Rutas del sitio (Next.js App Router)
│   ├── layout.tsx              # Layout global + SEO global + fuentes + WhatsAppButton
│   ├── page.tsx                # Página de inicio (/)
│   ├── globals.css             # Estilos globales
│   ├── robots.ts               # robots.txt dinámico
│   ├── sitemap.ts              # sitemap.xml dinámico
│   ├── opengraph-image.tsx     # Imagen OG por defecto del sitio (generada)
│   ├── favicon.ico             # Ícono de pestaña 256×256
│   ├── icon.png                # Ícono 512×512 (Android / PWA)
│   ├── apple-icon.png          # Ícono 180×180 (iOS "Añadir a inicio")
│   ├── blog/
│   │   ├── page.tsx            # Feed con el contenido COMPLETO de todos los artículos (/blog)
│   │   ├── [slug]/
│   │   │   ├── page.tsx            # Artículo individual — URL que indexa Google (/blog/slug)
│   │   │   └── opengraph-image.tsx # Imagen OG generada para ese artículo
│   │   └── categoria/[categoria]/page.tsx  # Feed filtrado por categoría
│   ├── sobre-augusto-ruiz/page.tsx  # Sobre mí (/sobre-augusto-ruiz)
│   ├── servicios/page.tsx      # Servicios (/servicios)
│   ├── prime-10/page.tsx       # PRIME-10 (/prime-10)
│   ├── docencia/page.tsx       # Docencia (/docencia)
│   ├── medios/page.tsx         # Medios (/medios)
│   ├── recursos/page.tsx       # Recursos recomendados (/recursos)
│   ├── contacto/page.tsx       # Contacto (/contacto) — bloque de WhatsApp + formulario
│   └── api/
│       ├── contact/route.ts    # API endpoint formulario de contacto → Web3Forms
│       └── newsletter/route.ts # API endpoint newsletter → Google Sheets
├── components/
│   ├── Navbar.tsx              # Barra de navegación
│   ├── Footer.tsx              # Pie de página
│   ├── WhatsAppButton.tsx      # Botón flotante de WhatsApp (todo el sitio)
│   ├── ContactForm.tsx         # Formulario de contacto
│   ├── GuideDownloadButton.tsx # Botón + modal de la guía PRIME-10 (correo corporativo)
│   ├── NewsletterForm.tsx      # Formulario newsletter
│   ├── SchemaScript.tsx        # Inyector de JSON-LD
│   ├── PostBody.tsx            # Renderiza el cuerpo Markdown parseado de un post
│   ├── BlogPostCard.tsx        # Tarjeta de preview de post (/blog, categorías, homepage)
│   └── sections/               # Secciones de la página de inicio
│       ├── HeroSection.tsx
│       ├── StatsSection.tsx
│       ├── ServicesSection.tsx
│       ├── TestimonialsSection.tsx
│       ├── BlogPreviewSection.tsx   # Se oculta sola si el blog está vacío
│       ├── AffiliationsSection.tsx
│       ├── Prime10Banner.tsx
│       ├── ParaQuienSection.tsx     # Segmentos por necesidad, enlazados a cada servicio
│       ├── ComoTrabajoSection.tsx   # Proceso en 4 pasos (<ol>) + CTA WhatsApp
│       └── CTASection.tsx
├── content/
│   ├── COMO-PUBLICAR.md        # Flujo para publicar posts (usuario envía texto → Claude publica)
│   └── blog/                   # ← LOS ARTÍCULOS DEL BLOG (un .md por artículo) — 3 publicados
├── docs/
│   └── INTEGRACIONES.md        # Cómo conectar Google Sheets (newsletter) y Web3Forms (contacto)
├── lib/
│   ├── inline-text.tsx         # Convierte [texto](/ruta) en enlaces dentro de strings de datos
│   ├── routes.ts               # Fecha real por ruta: alimenta sitemap y <LastUpdated>
│   ├── posts.ts                # Cargador/parser de los .md del blog
│   ├── schema.ts                # Schemas JSON-LD (Schema.org)
│   └── site.ts                  # Número de WhatsApp y helper whatsappUrl()
├── scripts/
│   └── patch-vercel-og.mjs     # Corrige un bug de @vercel/og en Windows (se ejecuta en postinstall)
├── public/
│   ├── profile-photo.jpg       # Foto de perfil optimizada (~70 KB) — reemplazar con mismo nombre
│   ├── llms.txt                # Índice corto para IAs (ChatGPT, Perplexity...)
│   └── llms-full.txt           # Versión larga de preguntas y respuestas para IAs
├── tailwind.config.ts          # Colores, fuentes, breakpoints
└── .env.local.example          # Variables de entorno de referencia
```
