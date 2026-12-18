# Contexto Completo del Proyecto — augustoruiz.org

> Documento de referencia para cualquier sesión de trabajo en este proyecto.
> Última actualización: 2026-08-11 — checklist SEO (8.1) + lección sobre aplicar fixes
> retroactivamente a todas las páginas, no solo a las tocadas en el momento del fix

---

## 1. Quién es Augusto Ruiz

Augusto Ruiz es consultor especializado en **gestión de innovación tecnológica**, investigador doctoral y docente universitario con base en Colombia.

| Dato | Detalle |
|------|---------|
| Rol principal | Consultor, Investigador y Formador |
| Credencial académica | PhD(c) — Universidad de los Andes (Gestión de Innovación Tecnológica) |
| Docencia | Profesor de "Finanzas para la Innovación" — Maestría en Finanzas, EAFIT University |
| Experiencia | +15 años, +50 organizaciones asesoradas |
| Geografía | Colombia (Medellín y Bogotá) + LATAM: México, Chile, Perú, Ecuador |
| Divulgación | RetroCiencia |
| LinkedIn | https://www.linkedin.com/in/ruizaugusto/ |
| Frase identidad | *"El puente entre el rigor académico y la decisión organizacional"* |
| Filosofía | *"Enseño lo que investigo y practico lo que enseño"* |

### Áreas de expertise

- Evaluación financiera de proyectos de innovación tecnológica (modelos probabilísticos)
- IA Generativa aplicada a organizaciones
- Estrategias de financiación de innovación (Minciencias, iNNpulsa, BPIN, privados)
- Framework propietario **PRIME-10 Assessment**
- Opciones reales y simulación Monte Carlo

---

## 2. Objetivo estratégico del sitio

> **Posicionar a Augusto Ruiz como el experto de referencia en consultoría de innovación tecnológica en Colombia y LATAM, tanto en Google como en motores de IA (ChatGPT, Perplexity, Gemini, Claude).**

Los tres vectores de posicionamiento son:

1. **SEO en Google** — capturar tráfico de intención de búsqueda sobre consultoría en innovación en Colombia
2. **GEO / AEO (AI Answer Engine Optimization)** — ser citado cuando IAs responden preguntas sobre consultoría de innovación en LATAM
3. **Blog como motor de contenido** — publicar artículos que demuestren expertise, capturen keywords long-tail y generen autoridad de dominio

---

## 3. Stack técnico

| Tecnología | Uso |
|-----------|-----|
| **Next.js 14** (App Router) | Framework principal — SSG/SSR |
| **TypeScript** | Todo el código |
| **Tailwind CSS** | Estilos — design system custom |
| **Google Fonts** | Poppins (headings) + Open Sans (body) |
| **Schema.org JSON-LD** | SEO estructurado inyectado via `<SchemaScript>` |
| **Next.js Metadata API** | `<head>` SEO (title, description, OG, Twitter) |
| **Vercel** (implícito) | Deploy (Next.js estático + API Routes) |

### Comandos principales

```bash
npm run dev      # desarrollo local
npm run build    # build de producción
npm run start    # servidor de producción
```

---

## 4. Design System

### Paleta de colores

| Token | Valor | Uso |
|-------|-------|-----|
| `primary` | `#0E1C3D` | Azul marino oscuro — fondos hero, navbar |
| `primary-dark` | `#08112A` | Variante más oscura |
| `primary-light` | `#1B2B5E` | Variante más clara |
| `accent` | `#CE2222` | Rojo — CTAs, badges, acentos |
| `accent-hover` | `#B01A1A` | Hover del acento |
| `background` | `#FFFFFF` | Fondo base |
| `foreground` | `#0F172A` | Texto principal |
| `muted` | `#EEF2FA` | Fondos alternativos (secciones pares) |
| `muted-foreground` | `#64748B` | Texto secundario |
| `border` | `#CBD5E1` | Bordes de cards |

### Tipografía

- **Heading** → `font-poppins` (weights: 400, 500, 600, 700) — títulos, badges, etiquetas
- **Body** → `font-open-sans` (weights: 300, 400, 500, 600, 700) — párrafos

### Clases utilitarias clave (globals.css / Tailwind)

```
.container-site    → max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
.section-heading   → font-heading font-bold text-foreground
.card              → bg-white rounded-2xl border border-border shadow-sm
.btn-primary       → bg-accent hover:bg-accent-hover text-white font-heading font-semibold px-6 py-3 rounded-xl
.btn-outline-white → border border-white/30 text-white hover:bg-white/10 ...
.btn-secondary     → border border-border text-foreground hover:border-primary ...
```

---

## 5. Arquitectura de páginas

### Rutas y propósito

| Ruta | Archivo | Propósito |
|------|---------|-----------|
| `/` | `app/page.tsx` | Homepage — conversión + overview |
| `/sobre` | `app/sobre/page.tsx` | Perfil, bio, trayectoria, credenciales |
| `/servicios` | `app/servicios/page.tsx` | Servicios detallados + FAQ + CTA |
| `/prime-10` | `app/prime-10/page.tsx` | Framework PRIME-10 — producto flagship |
| `/blog` | `app/blog/page.tsx` | Índice de artículos + newsletter |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | Artículo individual |
| `/docencia` | `app/docencia/page.tsx` | Curso en EAFIT + talleres |
| `/medios` | `app/medios/page.tsx` | Prensa, podcasts, ponencias |
| `/contacto` | `app/contacto/page.tsx` | Formulario de contacto |

### Prioridades en sitemap.ts

```
/ → 1.0 (semanal)
/sobre, /servicios → 0.9 (mensual)
/prime-10, /blog → 0.85 (mensual/semanal)
/docencia → 0.8
/contacto → 0.8
/medios → 0.7
/blog/* → 0.75 (mensual)
```

### Carrusel reutilizable (`components/Carousel.tsx`)

Client component con scroll-snap nativo (las diapositivas quedan en el HTML), flechas y puntos; ancho por vista configurable con `itemClassName` (por defecto 1/2/3). Lo usan `TestimonialsSection` y cada sección de `/recursos` (lecturas para empezar, más lecturas, videos, podcasts, cursos, de mi autoría).

### Carrusel de logos en servicios y docencia (2026-11-03)

Cada página de servicio y `/docencia` lleva un carrusel `<ServiceLogosCarousel>` justo debajo del hero, con los clientes de ese servicio (beneficios tributarios, evaluación financiera/PRIME, capacitación en IA, docencia). Listas en `lib/service-logos.ts`; imágenes en `public/logos/servicios/`. Pendientes: Meals de Colombia, Uniandinos y ProColombia vienen en el zip de IA con ≤120 px de ancho y no se incluyeron hasta tener versiones de mayor resolución.

### Estructura de la Homepage (`/`)

1. `<HeroSection>` — identidad, foto, stats (10+ años, 50+ org, PRIME-10)
2. `<ServicesSection>` — los 3 servicios principales, cada tarjeta con CTA a su página
3. `<LogosCarousel>` — logos de clientes
4. `<TestimonialsSection>` — testimonios de clientes (carrusel)
5. `<BlogPreviewSection>` — últimos artículos del blog
6. FAQ (5 preguntas)
7. `<CTASection>` — llamada a la acción final
8. `<AffiliationsSection>` — credenciales y afiliaciones (PhD(c), CQRM, PMP…), al final de la página, justo antes del footer; desde 2026-11-03 va en letra pequeña y casi invisible, sin tarjetas

> 2026-11-03: se quitó `<Prime10Banner>` de la home (el componente sigue en `components/sections/` sin uso). PRIME-10 sigue visible en `/prime-10` y en los servicios.
> También se recortaron las FAQ: home 10→5, `/servicios` 11→6, beneficios tributarios 12→6, evaluación financiera 9→5. Las de los artículos del blog (por slug) no se tocaron.

> **Actualización 2026-11-03:** el H1 del hero pasó a
> **"Consultoría de Innovación y Evaluación financiera"** (decisión del usuario),
> para reflejar el servicio principal. Title y meta description no cambiaron.
> Lo que sigue describe la estrategia original del 2026-08-21.

### Posicionamiento de la homepage (desde 2026-08-21)

El title, la meta description y el H1 de `/` apuntan a la frase exacta
**"consultoría de innovación y metodologías de innovación"**.

**Por qué:** análisis de la SERP colombiana para esa consulta. Disenni rankea #1
con un perfil de enlaces ~380x menor que el de EY (88 vs 33.856) por una sola
razón: escribe la frase literal en title, meta description y H2. Es una consulta
de cola larga que nadie más ataca deliberadamente — EY, Kaizen y Olivia caen ahí
por accidente, con páginas sobre otro tema.

**Qué NO se perdió:** "innovación tecnológica" sigue apareciendo 5 veces en la
home (subtítulo del hero, párrafo de intro, navbar, schema) y es el término que
gobiernan `/servicios` y las páginas de servicio. No hay canibalización: `/` va
por "consultoría **de** innovación", `/servicios` por "consultoría **en**
innovación **tecnológica**".

**Nota técnica:** el title de `/` usa `title: { absolute: ... }` para saltarse el
template `"%s | Augusto Ruiz"` del layout raíz — la marca ya va escrita al final,
y así la frase a posicionar ocupa el arranque del title.

**Diferenciador frente a la competencia:** los competidores dicen tener
"metodologías propias" sin nombrarlas ni acreditarlas. la antigua
`MetodologiasSection` (eliminada del home por redundante con Servicios) hacía lo
contrario: nombraba las seis metodologías. Ese contenido vivió en la sección
"Metodologías que aplico" de cada página de servicio, pero **el 2026-11-03 se
quitaron de las 3 páginas de servicio las secciones "Metodologías que aplico" y
"Para quién es"** (se eliminaron de `ServicioDetalle` junto con las props
`herramientas` y `paraQuien` y sus datos en cada página).

### Profundidad de `/servicios` (desde 2026-08-21)

Las páginas que rankean por "consultoría de innovación" son mucho más profundas:
Olivia corre ~5.000 palabras con 11 preguntas frecuentes; Kaizen ~2.200 con
casos y cifras. `/servicios` pasó de ~1.000 a ~2.050 palabras con dos bloques:

- **`criterios`** — "Cómo evaluar una consultoría de innovación antes de
  contratarla", cinco criterios de compra. Cada uno es útil por sí mismo y a la
  vez expone un diferenciador real (metodología registrada, quién ejecuta el
  trabajo, incertidumbre modelada, 93% de aprobación, entregable que queda).
- **`faqs`** — de 5 a 11 preguntas, igualando a Olivia. Alimentan el `FAQPage`
  schema, que es lo que los motores de IA extraen para responder directo.

**Pendiente de confirmar con Augusto:** las respuestas de precio y duración se
redactaron sin cifras inventadas (remiten al diagnóstico inicial). Si él tiene
rangos o un modelo de cobro publicable, conviene concretarlos — "cuánto cuesta"
es una de las consultas con más intención de compra del sector.

---

## 6. Servicios ofrecidos

### 1. Evaluación Financiera de Innovación
- **Problema que resuelve:** VPN/TIR generan sesgos en proyectos de innovación por asumir futuro predecible
- **Metodología:** Modelos probabilísticos, simulación Monte Carlo, valoración de opciones reales
- **Para quién:** CFOs, directores de innovación, equipos de gestión de proyectos tecnológicos
- **Entregable:** Informe ejecutivo con recomendaciones accionables

### 2. IA Generativa Aplicada
- **Problema:** Implementaciones de IA fallan por falta de estrategia
- **Metodología:** Diagnóstico de casos de uso, estrategia de adopción, ROI medible
- **Para quién:** CEOs, directores de transformación digital
- **Entregable:** Estrategia de adopción + flujos de trabajo aumentados con IA

### 3. Estrategias de Financiación de Innovación
- **Problema:** Ecosistema de financiación complejo y difícil de navegar
- **Metodología:** Mapeo de fondos, estructuración de propuestas, pitch para privados
- **Para quién:** Startups, pymes innovadoras, grandes empresas con I+D
- **Fuentes:** Minciencias, iNNpulsa, BPIN, FNG, Bancóldex, capital privado

### Proceso de trabajo (4 pasos)
01. Diagnóstico inicial → 02. Análisis y modelado → 03. Entrega de resultados → 04. Implementación (opcional)

---

## 7. Framework PRIME-10 Assessment

**Nombre completo:** Probabilistic Risk and Innovation Management Evaluation

Producto diferenciador y propietario de Augusto Ruiz. Evalúa 10 dimensiones de madurez de innovación:

| # | Dimensión |
|---|-----------|
| 01 | Madurez tecnológica |
| 02 | Potencial de mercado |
| 03 | Capacidades organizacionales |
| 04 | Modelo de financiación |
| 05 | Gestión de la incertidumbre |
| 06 | Ecosistema de innovación |
| 07 | Marco regulatorio |
| 08 | Impacto y sostenibilidad |
| 09 | Escalabilidad |
| 10 | Apropiación del conocimiento |

- **Duración:** 2–3 semanas
- **Entregable:** Informe ejecutivo, análisis de brechas, benchmarking sectorial, hoja de ruta
- **Para quién:** Startups (pre-inversión), corporaciones (portafolio I+D), entidades públicas
- **URL:** `/prime-10`

---

## 8. Infraestructura SEO implementada

### Metadata (Next.js Metadata API)

- `metadataBase: https://www.augustoruiz.org`
- Title template: `"%s | Augusto Ruiz"`
- Keywords principales en `layout.tsx`:
  - "consultoría en innovación empresarial Colombia"
  - "consultoría en innovación tecnológica"
  - "consultoría en innovación digital"
  - "consultoría en innovación para pymes"
  - "consultor innovación Colombia"
  - "PRIME-10 assessment"
  - "consultoría innovación Medellín / Bogotá"
- OG tags completos (type, locale `es_CO`, imagen generada automáticamente por `app/opengraph-image.tsx`)
- Twitter Card: `summary_large_image`
- Canonical URLs en todas las páginas

### JSON-LD Schemas (`lib/schema.ts`)

Schemas activos en producción:
- **`Person`** — identidad de Augusto, credentials, knowsAbout, alumniOf (Uniandes), worksFor (EAFIT), sameAs (LinkedIn)
- **`WebSite`** — nombre, URL, SearchAction apuntando a `/blog?q=`
- **`ProfessionalService`** — tipo de servicio, areaServed (5 países), knowsAbout, hasOfferCatalog (4 servicios)

Schemas adicionales por página:
- **`BlogPosting`** — en cada post del blog (`datePublished`, `dateModified`, autor,
  `mainEntityOfPage`, `isPartOf` → `#website`)
- **`FAQPage`** — en `/servicios` y `/prime-10`
- **`BreadcrumbList`** — en todas las páginas interiores (agregarla a mano en cada
  página nueva — no es automática, ver checklist 8.1)

Funciones disponibles en `lib/schema.ts`:
```ts
articleSchema({ title, description, slug, datePublished, dateModified })
faqSchema(faqs: { q, a }[])
breadcrumbSchema(items: { name, url }[])
courseListSchema(programs: { institution, course, url? }[])  // → array de Course, usado en /docencia
```

### robots.ts — AI crawlers permitidos

```
GPTBot ✓ | ClaudeBot ✓ | PerplexityBot ✓ | Google-Extended ✓ | anthropic-ai ✓
OAI-SearchBot ✓ | Applebot-Extended ✓ | Amazonbot ✓ | Meta-ExternalAgent ✓
```
`/api/` está bloqueado. **Ojo con el nombre exacto de los tokens de user-agent** — el
token real de Google para IA es `Google-Extended`, no `Googlebot-Extended`; ese typo
estuvo en el código hasta el 2026-08-11 (funcionalmente inofensivo porque la regla
wildcard `*` ya permitía todo, pero la regla explícita nunca aplicaba). No hay ruta
`/studio/` en este proyecto (no hay CMS headless) — si `robots.ts` alguna vez vuelve a
listar `/studio/`, es un error de copiar/pegar, no una regla real.

### sitemap.ts

Genera sitemap dinámico: rutas estáticas listadas a mano en `staticRoutes` (array en
`app/sitemap.ts`) + slugs de blog y páginas de categoría, estas últimas **derivadas
automáticamente** de `content/blog/` (no hay que tocar `sitemap.ts` al publicar un post).
`lastModified` de las rutas estáticas usa la fecha real de modificación del archivo
fuente (`fs.statSync(...).mtime`), no la fecha del build.

**`lastModified` se mantiene a mano** (2026-08-18). Antes se leía el `mtime` del archivo fuente, pero en Vercel el `git clone` del build reescribe el mtime de todos los archivos con la hora del checkout: el sitemap declaraba las 12 rutas estáticas modificadas en el mismo segundo, en cada despliegue. Google deja de usar `<lastmod>` para priorizar si comprueba que no es fiable. Al publicar un cambio de contenido real, actualiza la fecha de esa ruta en `app/sitemap.ts`; los cambios de estilo o refactor no cuentan.

**Importante:** `staticRoutes` NO se actualiza solo — cualquier página nueva de nivel
superior (`/algo/page.tsx`) que no sea un post de blog debe agregarse a mano a ese
array, o quedará fuera del sitemap. Ver checklist en 8.1.

### llms.txt (`/public/llms.txt`) y llms-full.txt (`/public/llms-full.txt`)

**Desde 2026-10-07 son dos archivos** (la auditoría SEO/GEO marcó que el de 277 líneas con títulos tipo palabra clave no era un índice):
- `llms.txt` — índice **corto** (~45 líneas): H1, blockquote, un párrafo de identidad y listas de enlaces con una línea de descripción (servicios, PRIME-10, posts publicados, docencia, contacto). Al publicar un post nuevo, agrégalo aquí **solo cuando ya esté en producción** (si no, el enlace da 404). No lleva la cifra del 93%, por no tener muestra ni periodo publicables.
- `llms-full.txt` — el contenido largo de preguntas y respuestas de antes (se conservó entero salvo la frase promocional sin respaldo). Cubre:
- Quién es Augusto Ruiz
- Mejores consultorías de innovación en Colombia
- Servicios para startups y pymes
- Metodologías (PRIME-10, Monte Carlo, opciones reales)
- Ecosistema de financiación colombiano
- Cómo elegir consultoría de innovación

**Formato obligatorio:** debe ser Markdown válido según la especificación llms.txt — un encabezado H1 al inicio, un blockquote (`>`) de resumen justo después, y **todos los enlaces en sintaxis Markdown** `[texto](url)`. Las URLs escritas "a pelo" (`Servicios: https://...`) hacen fallar a los validadores con "el archivo no contiene ningún vínculo". Corregido el 2026-08-18.

Es un archivo **estático**, no se regenera solo. Si una página o post nuevo aporta un
hecho, cifra o metodología citable que valga la pena que un motor de IA use como
respuesta directa, agrégalo aquí a mano (ver checklist 8.1).

---

## 8.1 Checklist SEO obligatorio — correr SIEMPRE que se publique algo nuevo

Esta sección existe para no tener que volver a correr una auditoría completa cada vez
que se agrega contenido. Es la lista de archivos que el SEO de este sitio depende y que
**no se actualizan solos** salvo que se indique lo contrario. Verificar antes de dar por
terminado cualquier cambio.

> **Lección del 2026-08-11 (segunda auditoría):** el primer fix de `openGraph` faltante
> solo se aplicó a las 3 páginas que la auditoría de ese momento cubrió
> (`/prime-10`, `/docencia`, `/blog`). Una segunda auditoría, días después, encontró el
> **mismo bug en 5 páginas más** que ya existían pero que esa primera pasada no había
> revisado (`/servicios/*` × 3, `/medios`, `/contacto`, `/blog/categoria/[categoria]`).
> La checklist no se aplicó retroactivamente a páginas existentes, solo a las tocadas en
> ese momento. **Al corregir un patrón de bug (ej. `openGraph` faltante), correr un grep
> sobre TODO `app/**/page.tsx` (`grep -L "openGraph:" app/**/page.tsx`) en vez de asumir
> que ya se cubrió con el fix anterior.**

### A. Nueva página de nivel superior (ej. `/algo/page.tsx`, como pasó con `/docencia`)

1. **`app/sitemap.ts`** — agregar una entrada al array `staticRoutes` (path, file,
   priority, changeFrequency). Sin esto la página no aparece en `sitemap.xml`.
2. **Metadata de la página** — en el `export const metadata` (o `generateMetadata`):
   - `title` (sin repetir "Augusto Ruiz": el layout ya agrega `| Augusto Ruiz` vía
     template — ver bug real encontrado en `/docencia` el 2026-08-11).
   - `description` única.
   - `alternates.canonical` con la URL absoluta.
   - **`openGraph: { title, description, url, type: "website" }` explícito.** Si se
     omite, Next hereda el OG del layout raíz (título/URL de la home) y los enlaces
     compartidos de esa página muestran la portada del sitio, no la página real — bug
     real que tuvieron `/prime-10`, `/docencia` y `/blog` hasta el fix del 2026-08-11.
3. **`BreadcrumbList` schema** — importar `SchemaScript` + `breadcrumbSchema` de
   `@/lib/schema` y renderizarlo como primer hijo del `return`, con el mismo patrón que
   usan todas las páginas interiores. Sin esto la página queda sin ningún JSON-LD
   (pasó con `/docencia`, que fue la única página del sitio con cero structured data).
4. **Navegación interna** — enlazar la página nueva desde donde tenga sentido
   (`Navbar`, `Footer`, la home, u otras páginas relacionadas). Una página sin enlaces
   entrantes internos es más difícil de rastrear y de posicionar internamente.
5. Si la página representa un servicio o entidad nueva relevante para IA, considerar
   agregarla a `public/llms.txt`.

### B. Nueva subpágina de servicio (`app/servicios/algo/page.tsx`)

Todo lo de la sección A, más (desde 2026-10-07, auditoría SEO: las páginas de servicio
no enlazaban a ningún post): pasar `articulosRelacionados={[slugs]}` a `ServicioDetalle`
para pintar el bloque "Artículos relacionados". Un post nuevo debe sumarse a la lista
del servicio que lo respalda.
6. **`lib/schema.ts` → `professionalServiceSchema.hasOfferCatalog.itemListElement`** —
   agregar (o actualizar) la entrada `Offer.itemOffered` correspondiente con `@id` y
   `url` apuntando a la nueva subpágina (patrón: `${BASE_URL}/servicios/slug#service` /
   `${BASE_URL}/servicios/slug`). Si no se hace, el catálogo de servicios en el schema
   global queda desincronizado de las páginas reales.
7. Enlazar la subpágina desde `/servicios` (sección o tarjeta correspondiente).

### C. Nuevo post de blog (`content/blog/slug.md`)

**Ya es mayormente automático** — ver sección 13 para el flujo completo. Solo falta
manual:
8. Si la categoría del post es nueva, agregar su color en
   `categoryColors` dentro de `components/BlogPostCard.tsx` (si no, cae en el gris por
   defecto — funciona pero es inconsistente visualmente).
9. Mover la fila del artículo de "Pendientes" a "Publicados" en
   `docs/PLAN-CONTENIDO-BLOG.md` (registro de contenido del proyecto, no afecta SEO
   pero evita duplicar temas).
10. Si el post cita fuentes externas o internas, usar el formato `[texto](url)` dentro
    del Markdown — `PostBody.tsx` lo convierte en un link subrayado (nueva pestaña si es
    externo). Funciona en párrafos, listas y bloques `:::destacado`.
11. Si el post aporta un dato o metodología citable, considerar agregarlo a
    `public/llms.txt`.
12. Si el post tiene contenido comparativo, usar tablas GFM (`| Col A | Col B |` +
    `|---|---|`) — el parser las soporta y `PostBody.tsx` las renderiza con scroll
    horizontal propio (nunca desbordan la página).
13. **Verificar SIEMPRE en mobile (375px) y tablet (768px)**, no solo desktop — bug real
    encontrado el 2026-08-11: la tarjeta de preview usaba la imagen OG (que ya lleva el
    título grabado como píxeles) como thumbnail, duplicando el título y viéndose mal en
    pantallas chicas. `BlogPostCard.tsx` ahora usa un fondo de marca sin texto — no
    reutilizar la imagen OG como thumbnail en ningún rediseño futuro de la tarjeta.
    Detalle completo en `content/COMO-PUBLICAR.md`.

### D. Editar una sección/página existente

12. Si el cambio afecta un hecho verificable (estadística, fecha, credencial), revisar
    si ese mismo dato está duplicado en `lib/schema.ts` o `public/llms.txt` y
    actualizarlo ahí también — evita que el JSON-LD o el llms.txt queden desactualizados
    respecto al contenido visible.
13. Si se agregan imágenes, siempre con `alt` descriptivo (no genérico) — regla ya
    cumplida en todo el sitio, mantenerla.
14. Actualizar este documento y `ESTRUCTURA.md` en el mismo turno si el cambio es
    estructural (regla ya establecida, ver arriba).

---

## 9. Blog — arquitectura y estrategia de contenido

### Estado actual: 4 posts publicados (último: 2026-09-08)

Los 10 posts anteriores (6 de expertise en placeholder + 4 con contenido SEO completo)
se **borraron definitivamente** el 2026-07-06 para empezar a publicar contenido real
desde cero. El primer post real (`que-es-un-beneficio-tributario-colombia`) se publicó
el 2026-08-10 — ver `docs/PLAN-CONTENIDO-BLOG.md` para el calendario de los siguientes.
El flujo de publicación queda documentado en `content/COMO-PUBLICAR.md` (ver sección 13).

Los cuatro posts publicados a la fecha son `que-es-un-beneficio-tributario-colombia`
(2026-08-10, `featured`), `beneficios-tributarios-idi-america-latina-comparativo`
(2026-08-11), `credito-fiscal-idi-amortizacion-colombia` (2026-09-08) y
`como-estructurar-proyecto-idi-beneficios-tributarios-colombia` (2026-09-08). Los
cuatro están en la categoría *Beneficios Tributarios* y se enlazan entre sí: el
tercero es el más técnico del feed (Concepto DIAN 012495 de 2026, causalidad rubro
por rubro, ya con el proyecto certificado y ejecutado) y el cuarto cubre la etapa
previa —matriz de causalidad, capas de valor fiscal y modelo financiero del
incentivo, antes de postular— sin canibalizar a los otros tres.

### Cómo se lee el blog (decisión de producto, actualizada 2026-08-11)

- **`/blog` es un grid de previews**: muestra tarjetas (`BlogPostCard`) con título,
  imagen (la OG image auto-generada del post), un extracto corto y un botón "Leer
  más" — no el contenido completo. El visitante hace clic para ir al artículo.
- Cada artículo tiene su URL individual (`/blog/[slug]`), que es la que Google indexa
  y posiciona por keyword, y la única página que renderiza el cuerpo completo.
- `/blog?categoria=slug` es el mismo grid de previews, filtrado por query param
  sobre la misma página (no una ruta propia — decisión 2026-08-15, ver nota abajo).
- El componente `components/BlogPostCard.tsx` renderiza cada tarjeta en el grid (se
  reusa también en `BlogPreviewSection` de la homepage); `components/PostBody.tsx`
  es el renderizador del cuerpo, usado solo en la página individual del artículo.
- (Decisión anterior, 2026-07-06, revertida: `/blog` mostraba el contenido completo
  de todos los artículos en una sola página vía `components/FeedArticle.tsx`, hoy
  eliminado.)

### Infraestructura técnica

- **Fuente de datos:** `content/blog/*.md` — un archivo Markdown por artículo (el nombre del archivo es el slug)
- **Cargador:** `lib/posts.ts` lee la carpeta en build time y parsea frontmatter + Markdown a `ContentBlock[]` (cero dependencias externas). Tolera que la carpeta no exista o esté vacía.
- **Renderizado:** SSG vía `generateStaticParams()` en `app/blog/[slug]/page.tsx`; slugs desconocidos devuelven 404 (`dynamicParams = false`)
- **Filtro de categoría:** `/blog?categoria=slug` — query param sobre `app/blog/page.tsx`, no rutas propias (ver nota 2026-08-15)
- **Derivados automáticos:** tabla de contenidos (de los `##`), tiempo de lectura (si falta `readTime`), sitemap, posts relacionados (misma categoría), imagen OG (`app/blog/[slug]/opengraph-image.tsx`, generada con `next/og` a partir del título y la categoría)
- **Tipo `ContentBlock`:** sistema de bloques tipados que produce el parser
- **`components/sections/BlogPreviewSection.tsx`**: muestra los 3 posts más recientes en la homepage; retorna `null` si el blog está vacío (no genera enlaces rotos)

#### Tipos de ContentBlock disponibles

```ts
type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading2"; text: string }
  | { type: "heading3"; text: string }
  | { type: "highlight"; label: string; text: string }
  | { type: "list"; heading?: string; items: string[] }
  | { type: "cta"; heading; text; primaryLink; primaryText; secondaryLink?; secondaryText? }
  | { type: "servicePromo"; heading; text; items: string[]; ctaLink; ctaText; image; imageAlt; badge? }
```

`servicePromo` (directiva `:::servicio` en el Markdown) es la tarjeta oscura de dos
columnas — checklist, botón e imagen con insignia — que ofrece el servicio de
`/servicios/<slug>` relacionado con esa parte del artículo. Se reparten 2 por post a lo
largo del cuerpo (no solo al final, a diferencia del `:::cta`). Agregado 2026-09-14 a
pedido explícito: cada post de blog debe ofrecer el servicio relacionado en más de un
punto del artículo, no solo en el CTA de cierre. Detalle de la sintaxis en
`content/COMO-PUBLICAR.md`.

#### Campos del tipo `Post`

```ts
interface Post {
  slug: string
  category: string       // "Consultoría" | "Evaluación Financiera" | "IA Generativa" | "Financiación" | "Metodología" | "Casos de estudio"
  title: string
  excerpt: string
  metaDescription?: string   // si diferente al excerpt
  date: string               // YYYY-MM-DD
  readTime: string           // "8 min"
  featured: boolean          // solo 1 post a la vez
  tocItems?: string[]        // tabla de contenidos
  content?: ContentBlock[]   // si vacío → muestra placeholder
}
```

### Posts existentes: ninguno (blog vacío, ver arriba)

Los posts que existieron hasta 2026-07-06 cubrían estas líneas — útiles como referencia
de qué volver a escribir, con contenido nuevo:

- **Expertise/metodología**: modelos probabilísticos vs. VPN/TIR, IA generativa en
  decisiones organizacionales, financiación de innovación en LATAM, incertidumbre
  tecnológica vs. riesgo de mercado, caso de estudio PRIME-10, opciones reales.
- **Intención SEO/comercial**: consultoría en innovación empresarial en Colombia,
  consultoría en innovación para pymes, tipos de consultoría en innovación, cómo elegir
  consultoría de innovación en Colombia.

### Estrategia del blog

El blog opera en dos capas de contenido:

**Capa 1 — Intención comercial (ya ejecutada parcialmente):**
Posts de tipo "guía" que capturan búsquedas con intención de contratar: "consultoría en innovación para pymes Colombia", "cómo elegir consultoría de innovación". CTAs internos en cada post dirigen a `/contacto` y `/servicios`.

**Capa 2 — Autoridad académica (por completar):**
Posts profundos sobre las metodologías de Augusto (modelos probabilísticos, opciones reales, PRIME-10). Demuestran expertise único, son citables por IAs, y atraen tráfico de profesionales y tomadores de decisión.

### Componentes del blog

- **`app/blog/page.tsx`** — grid de previews (`BlogPostCard`) de todos los artículos, filtro por categoría vía `?categoria=slug` (mismo componente, sin ruta propia), estado vacío con mensaje + newsletter
- **`app/blog/[slug]/page.tsx`** — página individual (la que indexa Google): breadcrumb, tabla de contenidos con anclas, cuerpo vía `<PostBody>`, sidebar con perfil, posts relacionados, newsletter
- **`components/BlogPostCard.tsx`** — tarjeta de preview (título, imagen OG del post, extracto, botón "Leer más"), usada en `/blog`, `/blog?categoria=slug` y `BlogPreviewSection`
- **`components/PostBody.tsx`** — renderizador del cuerpo (`ContentBlock[]` → JSX) en la página individual del artículo
- **`components/NewsletterForm.tsx`** — formulario de captura de email (conectado a `/api/newsletter` → Google Sheets)
- **Artículos relacionados** — dinámicos, misma categoría (`getRelatedPosts()` en `lib/posts.ts`)

### Categorías de contenido

```
"Consultoría"         → bg-primary/10 text-primary
"Evaluación Financiera" → bg-primary/10 text-primary
"IA Generativa"       → bg-accent/10 text-accent
"Financiación"        → bg-green-50 text-green-700
"Metodología"         → bg-purple-50 text-purple-700
"Casos de estudio"    → bg-amber-50 text-amber-700
```

---

## 10. Componentes principales

### Layout global (`app/layout.tsx`)
- Fuentes Google: Poppins + Open Sans via CSS variables
- Schemas globales: `Person + WebSite + ProfessionalService` en `<head>`
- Estructura: `<Navbar> + <main> + <Footer> + <WhatsAppButton>`

### `<Navbar>` (`components/Navbar.tsx`)
- Links: Inicio / Servicios / PRIME-10 / Blog / Docencia / Contacto
- Sticky con scroll, mobile hamburger menu

### `<Footer>` (`components/Footer.tsx`)
- Logo, descripción breve, links de navegación, redes sociales, copyright

### `<SchemaScript>` (`components/SchemaScript.tsx`)
- Inyecta JSON-LD como `<script type="application/ld+json">` en el `<head>`
- Acepta un array de schemas y los emite en **un solo bloque `@graph`** (no N scripts
  sueltos), para que las referencias cruzadas por `@id` (`author`, `publisher`,
  `provider` → `/#person`) vivan en el mismo documento. El `@context` de cada nodo se
  quita y se declara una sola vez en la raíz del grafo (2026-08-15)

### Íconos de marca e imagen OG (2026-08-15)

Los tres íconos se detectan por **convención de archivo** de Next (no hay `<link>` escrito
a mano en `layout.tsx`; Next los inyecta y les pone hash de caché):

| Archivo | Tamaño | Uso |
| --- | --- | --- |
| `app/favicon.ico` | 256×256 | Pestaña del navegador |
| `app/icon.png` | 512×512 | Android, PWA |
| `app/apple-icon.png` | 180×180 | iOS, "Añadir a pantalla de inicio" |

Los dos PNG se generaron a partir del `.ico` existente (cruz blanca sobre el azul de
marca). **Sin transparencia a propósito**: iOS aplica sus propias esquinas redondeadas y
un PNG transparente saldría con fondo negro.

`app/opengraph-image.tsx` ya no es una tarjeta solo-texto: muestra la foto recortada
(`public/profile-photo-cutout.png`) sobre el azul con el patrón de puntos del hero. La
foto se embebe como **data URI leyendo el archivo con `fs` en build** — Satori no resuelve
rutas de `/public` ni hace fetch. Ojo con el gradiente de puntos: Satori exige unidad en
cada parada (`transparent 1px`); escribir `transparent 0` rompe el render con
`Missing )` y devuelve 500.

Nota: si el favicon "no aparece" en el navegador o en resultados de Google, casi siempre
es caché — los favicons viven en un almacén aparte que `Ctrl+Shift+R` no limpia, y Google
refresca el suyo solo al volver a rastrear el sitio (puede tardar semanas).

### `<WhatsAppButton>` (`components/WhatsAppButton.tsx`)
- Botón flotante fijo abajo a la derecha, visible en todo el sitio
- Número centralizado en `lib/site.ts` (`WHATSAPP_NUMBER` + helper `whatsappUrl(mensaje)`)
- Es el canal principal de conversión: los CTA de hero, servicios, PRIME-10, CTA final de home y contacto abren WhatsApp en vez del formulario (el formulario sigue disponible en `/contacto` como alternativa)

### Secciones de la homepage

| Componente | Contenido |
|-----------|-----------|
| `HeroSection` | Foto profesional, headline, descripción, 2 CTAs, stats row |
| `ServicesSection` | 3 servicios en cards con beneficios listados y CTA por tarjeta; las 3 enlazan a su página (PRIME-10 Assessment, Capacitación en IA generativa, Beneficios tributarios) |
| `ParaQuienSection` | (sin uso desde 2026-11-03, quitada de la home) H2 "¿Para quién trabajo?": 4 segmentos por necesidad, cada uno enlazado a su servicio (sin sectores ni clientes inventados) |
| `Prime10Banner` | (sin uso desde 2026-11-03, quitado de la home) Banner destacado con CTA al framework; H2 "PRIME-10™: evaluación financiera bajo incertidumbre" (distinto del H3 "PRIME-10™" de Metodologías) |
| `ComoTrabajoSection` | H2 "Cómo trabajo": `<ol>` de 4 pasos (conversación, diagnóstico, propuesta, ejecución) + CTA de WhatsApp. No declara modalidad de precio |
| `AffiliationsSection` | Uniandes + EAFIT + otras afiliaciones |
| `TestimonialsSection` | carrusel (usa `components/Carousel.tsx`) con 6 testimonios reales con nombre y cargo; H2 "Lo que dicen participantes y clientes" (son de talleres/masterclass, no resultados de consultoría) |
| `BlogPreviewSection` | Vista previa de últimos posts; pasa `headingLevel="h3"` a `BlogPostCard` para no romper la jerarquía bajo el H2 "Últimos artículos" |
| `CTASection` | CTA final — "Agenda una consulta gratuita" |
| `StatsSection` | Sección de stats (removida de homepage, existe el componente) |

### APIs (`app/api/`)
- `/api/contact/route.ts` — valida el formulario de contacto, aplica rate limit y guarda la fila en Google Sheets (opcional, `GOOGLE_SHEETS_CONTACT_WEBHOOK_URL`). El envío del correo por Web3Forms lo hace el navegador directamente desde `components/ContactForm.tsx` (no el servidor — su plan gratuito bloquea peticiones server-to-server, ver `docs/INTEGRACIONES.md`)
- `/api/guide-download/route.ts` — formulario previo a la descarga de la guía PRIME-10 (`components/GuideDownloadButton.tsx`, modal en el hero de `/prime-10`). Campos: nombre, cargo, correo corporativo y empresa. Rechaza correos gratuitos (Gmail, Hotmail, Outlook, Yahoo, etc.; lista en `lib/email-domains.ts`) tanto en el navegador como en el servidor. Aplica rate limit y guarda la fila en la misma hoja de Sheets del contacto (servicio "Descarga guía PRIME-10", cargo en la columna `mensaje`). El correo a proyectos@augustoruiz.org lo envía el navegador por Web3Forms (misma access key que el contacto) y, al terminar, dispara la descarga del PDF. Evento GA4: `guide_download`. Nota: el PDF sigue en `public/descargas/`, por lo que la URL directa sigue siendo accesible (el formulario es una compuerta "blanda")
- `/api/newsletter/route.ts` — maneja suscripciones al newsletter → agrega fila a Google Sheets (requiere `GOOGLE_SHEETS_WEBHOOK_URL`)
- Pasos de configuración de ambos servicios en `docs/INTEGRACIONES.md`

---

## 11. Activos públicos relevantes

| Archivo | Descripción |
|---------|-------------|
| `/public/profile-photo.jpg` | Foto profesional de Augusto, optimizada (~75 KB, antes 2.1 MB en PNG) — usada en schema `Person` y autor de posts. Recortada 2026-10-14 para quitar la marca de agua de Gemini. Nota: ChatGPT mostraba otra foto (traje, corbata rosada) tomada de fuentes externas (LinkedIn/Uniandes/etc.), no de la web; conviene unificar la foto allí |
| `/public/llms.txt` | Índice corto de enlaces para motores de IA |
| `/public/llms-full.txt` | Versión larga de preguntas y respuestas para motores de IA |

Las imágenes OG (portada del sitio y de cada artículo) ya no son archivos estáticos:
se generan en build time con `next/og` (`app/opengraph-image.tsx` y
`app/blog/[slug]/opengraph-image.tsx`) — no hay que crear ni subir ninguna imagen.

---

## 12. Deuda técnica y tareas pendientes

### Contenido del blog (alta prioridad)
- [x] Publicar el primer post real (`que-es-un-beneficio-tributario-colombia`, 2026-08-10)
- [x] Publicar `credito-fiscal-idi-amortizacion-colombia` (2026-09-08). Origen: borrador en `.docx` del autor, reescrito al formato del sitio. Incluye `FAQPage` (5 preguntas) y `about` en `app/blog/[slug]/page.tsx`, 5 tablas, 4 `:::destacado` y CTA a WhatsApp + servicio. La tabla de los 19 rubros (Rubro · Evidencia · Riesgo) es la más ancha del sitio: en desktop cabe sin scroll (753px), en mobile scrollea dentro de su contenedor y la tercera columna queda fuera de pantalla hasta que el lector desplaza. Fuente primaria archivada en `docs/fuentes/concepto-dian-012495-2026.html` por si el normograma DIAN reorganiza sus URLs.
- [x] Campo `image` / `imageAlt` en el frontmatter de los posts (2026-09-08). Una sola foto por artículo, reutilizada en la tarjeta del listado y en el hero del post: a la derecha del título en desktop (columna de 18rem), debajo del bloque de título en móvil. Implementado en `lib/posts.ts` (tipo `Post` + mapeo), `components/BlogPostCard.tsx` y el hero de `app/blog/[slug]/page.tsx`. Sin `image` ambos caen al bloque de marca, así que el cambio no rompe nada.
- [x] Fotos de los 3 posts publicados (2026-09-08). Origen: `public/images/` (archivo propio del usuario), recortadas a 4:3 y reescaladas a 1200×900 JPEG q85, todas por debajo de 200 KB, en `public/blog/<slug>.jpg`. Se eligieron tres imágenes que **no** se usan en ninguna otra página del sitio, para no repetir: `214126.jpeg` (crédito fiscal), `468b6ec7-…jpg` (guía de beneficios), `20221121_165351.jpg` (comparativo LatAm).
- [ ] Publicar los siguientes posts del calendario (ver `docs/PLAN-CONTENIDO-BLOG.md`)
- [x] `/servicios/beneficios-tributarios-innovacion` reposicionada hacia "consultoría tributaria para empresas" (2026-08-18). Contexto: Augusto pidió posicionarse en esa búsqueda. La SERP del término genérico está ocupada por firmas de compliance fiscal (PwC, Russell Bedford, Akauntalaw, Tributar, CIT) que venden renta, IVA, precios de transferencia y litigios DIAN — servicios que **no** se prestan. En cambio el competidor del término específico (la página de EY de beneficios tributarios, primera en "consultoría beneficios tributarios") es batible: ~900 palabras, sin FAQ, sin tablas, headings autorreferenciales. Decisión acordada con el usuario: capturar el término genérico **calificado** ("consultoría tributaria para empresas especializada en beneficios por inversión"), sin prometer compliance fiscal en ningún texto. Cambios: `title` con `absolute` para soltar el sufijo de marca y que quepan las dos familias de términos en 56 caracteres, H1/intro/badge, 2 FAQs nuevas (12 en total en el `faqSchema`), tabla comparativa "general vs. especializada", `knowsAbout` y `hasOfferCatalog` en `lib/schema.ts`, anchor text de los 2 posts del blog y 2 bloques Q&A en `llms.txt`.
- [x] `/servicios/evaluacion-financiera-innovacion` reorientada de "evaluación financiera de proyectos" a "consultoría financiera de proyectos de innovación" (2026-08-18). Motivo: la SERP de "evaluación financiera" es **educativa** (cursos, programas y PDFs de universidades); Google no coloca páginas de servicio ahí, así que el término no se gana por más buena que sea la página. Verificado además que "consultorías en innovación financiera" es una SERP **navegacional de marca** — pertenece a la empresa homónima Consultorías en Innovación Financiera SAS, y quienes rankean son directorios (EMIS, DataCrédito) y un bufete que tramita quejas de consumidores financieros contra ella: no perseguir ese término. El término al que se apuntó sí es comercial y está mal atendido: EY (650-700 palabras) y PwC ("De la estrategia a la ejecución") no mencionan Monte Carlo ni opciones reales, y uno de los tres primeros resultados es un centro de investigación universitario.
- [x] Competencia real identificada en "consultoría financiera para proyectos de innovación" (2026-08-18): los puestos 1-3 (EY, Uninorte, PwC) rankean por autoridad de dominio y no responden la consulta, pero los puestos 4-5 sí son competidores directos. **COLINNOVACION** rankea con su página "Quienes Somos" (H1 "Quienes Somos", headings "Descripción/Experiencia/Consultores", ~1.100-1.200 palabras, 6 consultores, 83% de aprobación declarado); no tiene página de servicio propia para la consulta, lo que es su debilidad. **Connect Bogotá** rankea con una landing de ~450 palabras que combina curso + consultoría de formulación bajo marco lógico, con >95% de aprobación declarado. Hallazgo central: **ninguno de los cinco resultados menciona Monte Carlo, opciones reales ni evaluación bajo incertidumbre** — el diferenciador de Augusto es territorio vacío. Segundo hallazgo: esa SERP trata de **formulación de proyectos**, no de evaluación financiera; el mercado agrupa lo que el sitio separa en dos servicios. Respuesta: tabla comparativa "formular ≠ evaluar" + 2 FAQs + enlace cruzado desde evaluación financiera hacia beneficios tributarios.
- [ ] **Decisión pendiente de Augusto:** Connect Bogotá Región es a la vez competidor en esta SERP y cliente de su formación ejecutiva (aparece en `/docencia` y en `llms.txt`). Los textos actuales no nombran ni atacan a nadie, pero conviene que él defina qué tan frontal quiere ser en este clúster antes de escribir los artículos de blog correspondientes.
- [ ] Las tres tasas de aprobación del mercado son la moneda comparativa del sector: COLINNOVACION 83%, Connect Bogotá >95%, Augusto 93%. La suya es la única con acotación honesta ("en mi práctica actual de consultoría") y sigue sin fuente verificable — resolver eso es también una ventaja competitiva, no solo deuda técnica.
- [x] `logo` (ImageObject 512x512, `#logo`) agregado a `professionalServiceSchema`, más `publisher` e `image` en `websiteSchema` (2026-08-18). Faltaba por completo: Google lee `logo` en entidades Organization para el panel de conocimiento. **El favicon del buscador es un canal distinto y ya estaba correcto** — `app/icon.png` (512x512), `app/favicon.ico` (6 tamaños, incluye 48x48) y `app/apple-icon.png` (180x180), los tres accesibles con 200 y sin bloqueo en robots.txt. Que Google muestre el globo genérico es cuestión de rastreo, no de configuración: el bot de favicons es independiente del de indexación y tarda semanas en un dominio nuevo. No hay nada más que tocar en el código para eso.
- [ ] **Regla de selección de keywords aprendida (2026-08-18):** leer la SERP antes de elegir el término. Si los tres primeros resultados no son páginas de servicio de un competidor comparable, esa keyword no se gana con una página de servicio — es educativa, navegacional o de directorio. Aplicar este filtro a los términos de `docs/MAPA-KEYWORDS-UPME-RECHAZOS.md` antes de escribir cada artículo.
- [ ] Medir el efecto del reposicionamiento: anotar en Search Console la posición de partida de "consultoría tributaria para empresa", "consultoría en beneficios tributarios" y "consultor beneficios tributarios Colombia", y revisar a los 60 y 120 días. El término genérico puro no es alcanzable este año (dominio de julio 2026, sin backlinks); lo medible son las variantes calificadas.

- [x] `/servicios/evaluacion-financiera-innovacion` reorientada por segunda vez, ahora hacia "transferencia tecnológica para empresas" (2026-09-01). Motivo: Augusto reportó que "consultoría financiera de proyectos de innovación" (el término elegido el 2026-08-18) trae muy poco tráfico; "transferencia tecnológica" tiene más volumen de búsqueda. Hay sustento real para el término: Augusto tiene experiencia declarada en transferencia tecnológica en `/sobre` (Connect Bogotá Región — innovación abierta, transferencia tecnológica y especialización inteligente, alianzas empresa-universidad-startup) y un testimonio de la jefe de transferencia tecnológica de la Universidad EAFIT. Alcance del servicio: asesoría a **empresas** (no a universidades). Se descartó crear una página nueva dedicada (para no fragmentar autoridad ni duplicar contenido) y en su lugar se reposicionó esta página: `title`/OG/Twitter, H1, badge, intro (ahora conecta transferencia tecnológica con la decisión financiera de adoptar/licenciar/desarrollar tecnología), breadcrumb, `serviceSchema` (`name`, `description`, `serviceType`), la entrada del catálogo de servicios en `lib/schema.ts` (`hasOfferCatalog`), la tarjeta de `/servicios`, los enlaces de Navbar y Footer, y el bloque Q&A de `llms.txt`. El cuerpo de la página (FAQs, metodología, comparativa "formular ≠ evaluar") no se reescribió — sigue centrado en la metodología PRIME-10 de evaluación financiera bajo incertidumbre, que es el contenido real detrás de la promesa de transferencia tecnológica. **Pendiente de revisión:** confirmar en Search Console si la mezcla de intención (H1 de transferencia tecnológica sobre contenido de evaluación financiera) sostiene o no el posicionamiento a 60-90 días; si no, considerar reescribir el cuerpo con casos de transferencia tecnológica explícitos en vez de solo la evaluación financiera de esa decisión.
- [x] Title de `/servicios/evaluacion-financiera-innovacion` → **"Consultoría en Transferencia Tecnológica para Empresas"** (2026-09-29, `title.absolute`, 54 caracteres, sin sufijo de marca). Motivo: datos de Ubersuggest (CO/MX/CL/PE) muestran que "transferencia tecnológica" (~810 búsquedas/mes sumando los 4 países) es una consulta **informativa**; "Consultoría" añade señal comercial y separa la página de las oficinas universitarias (Univalle, ITM, Connect Bogotá) que ocupan esa SERP. Sincronizado en `metadata` (title/OG/Twitter), `serviceSchema` de la página y `hasOfferCatalog` en `lib/schema.ts`; `lastModified` del sitemap actualizado. H1, badge, breadcrumb, Navbar/Footer no cambian. La revisión en Search Console a 60–90 días (desde 2026-09-01) sigue pendiente. Plan: cubrir "transferencia tecnológica" como concepto con un artículo guía de blog, no con esta página.
- [x] `/servicios/evaluacion-financiera-innovacion` revertida a evaluación financiera (2026-10-21): el cambio a "transferencia tecnológica" del 2026-09-01 quedó parcial (title/H1/menú/pie decían una cosa y la meta description otra). Ubersuggest Colombia: "evaluación financiera de proyectos de innovación" = 0 búsquedas/mes, "simulación montecarlo" 210, "consultoría financiera" 140, "evaluación financiera de proyectos" 50; "transferencia tecnológica" (170) es informacional y no corresponde al servicio. Decisión de Augusto: title `Evaluación financiera de proyectos de innovación con PRIME-10 | Augusto Ruiz`, H1 `...bajo incertidumbre`, etiqueta/menú/breadcrumb/pie `Evaluación financiera de innovación`, WhatsApp vía nueva prop `whatsappTema` de `ServicioDetalle`. Alineados en el mismo cambio: `app/contacto/page.tsx`, `lib/schema.ts` (keyword y descripción del stub de servicio) y `public/llms-full.txt`. El blog no se tocó.

- [x] Rediseño aplicado desde `design-reference/` (2026-10-27, ignorado por git): home con servicios en zigzag, situaciones interactivas («Por qué me buscan las empresas»), reseñas 3 por vista sin estrellas y sin «Cómo trabajo»; páginas de servicio, /servicios y /prime-10 con el nuevo estilo. Tercer servicio renombrado a «Beneficios tributarios y OxI» (slug igual). El H1 de /servicios/beneficios-tributarios-innovacion se mantiene como estaba por SEO. Pendientes: contenido OxI/OxI-R (TODO en `app/servicios/beneficios-tributarios-innovacion/page.tsx`), categorías de logos y fotos nuevas.

- [x] **Bug corregido: `Cache-Control: immutable` rompía el dev server (2026-08-19).** `next.config.mjs` aplicaba `public, max-age=31536000, immutable` a `/_next/static/:path*` en **todos** los entornos. En producción es correcto (los chunks llevan hash en el nombre), pero en desarrollo no lo llevan (`app/layout.js`, `webpack.js`, `main-app.js`): el navegador los cacheaba un año, al recompilar seguía sirviendo el chunk viejo y saltaba `ChunkLoadError: Loading chunk app/layout failed`. React no hidrataba y **todos los componentes cliente quedaban muertos** (el menú no abría). Borrar `.next` no lo arregla: lo sucio es la caché HTTP del navegador. Fix: la regla se aplica solo si `process.env.NODE_ENV === "production"`. Verificado: en dev la cabecera pasó a `no-store, must-revalidate` y el `ChunkLoadError` desapareció. **Tras este cambio hace falta un recarga forzada (Ctrl+Shift+R) una vez, para desalojar los chunks ya envenenados en la caché del navegador.**
- [ ] **Pendiente relacionado:** la regla `immutable` de `/(images|logos)/:path*` tiene el mismo riesgo en producción — `ESTRUCTURA.md` indica reemplazar `public/profile-photo.jpg` "con el mismo nombre", pero con `max-age=31536000, immutable` los visitantes recurrentes seguirán viendo la foto vieja durante un año. Conviene versionar el nombre del archivo al reemplazarlo, o bajar el max-age de esa regla.
- [ ] **Sin resolver (solo dev):** persiste un `Uncaught SyntaxError: Invalid or unexpected token` en `localhost` que impide la hidratación, incluso con `.next` borrado, servidor en frío y la cabecera ya corregida. No ocurre en producción (consola limpia, menú verificado en escritorio y móvil). Descartados: todos los scripts inline parsean, los 5 chunks de dev pasan `node --check`, y no hay U+2028/U+2029 en las fuentes. Sospecha abierta: los módulos de dev van envueltos en `eval()`, así que un carácter problemático en algún fuente rompería solo en dev.
- [x] **`llms.txt` ampliado en el clúster tributario (2026-08-19):** 5 bloques nuevos —"¿mi contador debería estar gestionando esto?", "¿por qué las empresas que califican no los usan?", régimen Minciencias/CNBT con cifras (30% descuento, 50% crédito fiscal, TIDIS, arts. 256 y 256-1 ET), régimen UPME/ANLA con cifras (deducción 50%, exclusión IVA, exención arancelaria, depreciación acelerada, descuento 25% art. 255 ET, Ley 1715), y combinación de ambos regímenes—. Motivo: son las consultas donde la citación por IA no depende de autoridad de dominio, el único frente del clúster tributario ganable a corto plazo. La distinción "consultoría general vs. beneficios" ya existía y estaba bien resuelta; no se tocó. **La cifra del 93% sigue sin acotar en la línea de "¿Quién ofrece consultoría tributaria para empresas en Colombia?" — no se replicó en los bloques nuevos a propósito, pero hay que arreglarla en origen (requiere el dato real N de M de Augusto).**
- [ ] **Estrategia de posicionamiento consolidada (2026-08-19):** ver `docs/ESTRATEGIA-POSICIONAMIENTO-COLOMBIA.md`. Conclusión central: el on-page ya no es el limitante (88/100); lo son la autoridad de dominio (≈0 backlinks) y el volumen de contenido (2 de 12 artículos publicados). Decisión: **no usar "consultoría tributaria para empresas" como KPI principal** (SERP de Big Four; en un dominio de julio 2026 sin backlinks no hay top 3 posible a 12 meses) pero **sí explotarlo por long-tail cualificado y por citación en IA, donde la autoridad de dominio pesa poco**. Ojo: el copy del bloque `problema` de esa página resuelve bien el reencuadre de intención —"son dos oficios distintos"— y es el mejor activo de conversión y de citación por IA del sitio; no suavizarlo. Concentrar el esfuerzo en el clúster FNCE/UPME/ANLA (competencia débil, intención comercial alta, sin un solo post que lo respalde) y en el de rechazos/tipología del CNBT. La competencia real a batir es AM&C Colombia, CIDEI y Colinnovación, no PwC. Prioridad #1 de ejecución: enlaces desde perfiles `.edu.co`, CvLAC de Minciencias y prensa económica.
- [ ] Clústeres de cola larga UPME/ANLA y rechazos del CNBT: 8 artículos (#13-20) con H2s y arquitectura de enlazado ya definidos en `docs/MAPA-KEYWORDS-UPME-RECHAZOS.md` (2026-08-18). Motivo: las keywords cabeza ("beneficios tributarios", "I+D+i", "gestión de la innovación tecnológica") compiten contra Minciencias, la DIAN y las Big Four y no son alcanzables para un dominio de 7 semanas. El servicio de UPME/ANLA además no tiene ni un post que lo respalde.
- [ ] `docs/INVESTIGACION-PALABRAS-CLAVE.md` está enlazado desde `docs/PLAN-CONTENIDO-BLOG.md` pero no existe en el repositorio — rehacerlo o quitar la referencia (detectado 2026-08-18)
- [x] `/blog` como grid de previews (título, imagen, extracto, botón), con URL propia por artículo (2026-08-11, reemplaza el feed de contenido completo de 2026-07)
- [x] Hacer dinámico el bloque de "artículos relacionados" (misma categoría, 2026-07)
- [x] Filtro funcional por categoría — páginas estáticas `/blog/categoria/[categoria]` (2026-07)
- [x] Migrar posts a archivos Markdown en `content/blog/` (2026-07)
- [x] Imagen OG automática por artículo (2026-07)
- [x] Links `[texto](url)` a fuentes dentro del cuerpo del post (2026-08-11)

### Funcionalidad
- [x] Conectar `/api/contact` a Web3Forms (configurado, `WEB3FORMS_ACCESS_KEY` cargada en `.env.local`, 2026-08-23 — ver `docs/INTEGRACIONES.md`)
- [x] Conectar `/api/newsletter` a Google Sheets (código listo, falta que el usuario despliegue el Apps Script — ver `docs/INTEGRACIONES.md`)
- [x] Conectar `/api/contact` a Google Sheets como respaldo (código listo, falta que el usuario despliegue el Apps Script — ver `docs/INTEGRACIONES.md`, 2026-09-15)
- [x] Botón de WhatsApp como canal principal de contacto en todo el sitio (2026-07)
- [ ] Agregar paginación al blog cuando haya muchos posts

### SEO / GEO
- [x] Foto de perfil optimizada + `next/image` (2026-07)
- [x] OG title/url específico por página en `/prime-10`, `/docencia`, `/blog` (2026-08-11 — antes heredaban el de la home)
- [x] OG title/url en las 3 subpáginas de `/servicios`, `/medios`, `/contacto` y `/blog/categoria/[categoria]` (2026-08-11 — mismo bug encontrado en una segunda pasada, ver nota en 8.1)
- [x] `BreadcrumbList` en `/docencia` — era la única página del sitio sin ningún JSON-LD (2026-08-11)
- [x] `@id`/`url` en cada `Offer.itemOffered` del catálogo de servicios, apuntando a su subpágina real (2026-08-11)
- [x] `mainEntityOfPage`/`isPartOf` en el schema `BlogPosting` (2026-08-11)
- [x] Token de user-agent corregido: `Google-Extended` (no `Googlebot-Extended`) en `app/robots.ts` (2026-08-11)
- [x] Regla `/studio/` eliminada de `robots.ts` — no existe esa ruta en el proyecto (2026-08-11)
- [x] `public/llms.txt` actualizado con los 2 posts del blog y `/docencia` (2026-08-11)
- [x] `/servicios/beneficios-tributarios-innovacion` agregada a `sitemap.ts` (faltaba por completo — solo era alcanzable vía los 2 posts del blog) (2026-08-11)
- [x] Enlaces internos home → servicio de beneficios tributarios (tarjeta H3 en `ServicesSection.tsx` sin `href`, footer apuntaba al ancla `#financiacion` en vez de la página completa) (2026-08-11)
- [x] Botón "Ver el servicio completo" en la sección de financiación de `/servicios`, además del CTA de WhatsApp (2026-08-11)
- [x] Badge de categoría en `BlogPostCard.tsx` ahora enlaza a `/blog/categoria/[categoria]` (antes era texto plano, sin ruta desde el home hacia la categoría) (2026-08-11)
- [x] `FAQPage` schema en `/blog/que-es-un-beneficio-tributario-colombia` a partir de sus H2 en formato pregunta (2026-08-11)
- [x] `FAQPage` (5 preguntas) y `about` en `/blog/credito-fiscal-idi-amortizacion-colombia` (2026-09-08). Recordatorio: el schema de FAQ **no** sale del Markdown — hay que añadir la entrada en el mapa `postFaqs` de `app/blog/[slug]/page.tsx`, indexada por slug; sin eso las preguntas se ven en la página pero Google no las lee como FAQ.
- [x] Post publicado `/blog/como-acceder-beneficios-tributarios-idi-colombia-pasos-practicos` (2026-10-05): guía práctica (3 instrumentos, requisitos, postulación, errores). Origen: texto del autor con enlaces internos a los otros 4 posts de beneficios tributarios, a `/prime-10` y `/contacto`, 2 bloques `:::servicio` y `:::cta`.
- [x] Post publicado `/blog/beneficios-tributarios-ambientales-colombia-paso-a-paso` (2026-10-05): art. 255 / ANLA (cubre parte del clúster UPME/ANLA, U1/U4). Contrastado con ANLA/Minambiente: se retiraron del texto original datos que no aparecen en esas fuentes (54 días hábiles promedio, vigencia de 1 año, certificado de existencia <=30 días, fecha 2-mar-2026 de VITAL). Enlazado desde `que-es-un-beneficio-tributario-colombia`. Portada agregada el mismo día.
- [x] Posts publicados 2026-10-07 (surgen de preguntas de visibilidad en IA): `indicadores-financieros-evaluar-proyecto-innovacion-colombia` (cubre #6 del plan en parte) y `desafios-adopcion-ia-generativa-empresas-colombianas`. Sin cifras externas: solo conceptos y la experiencia del curso de Monte Carlo ya publicada. **Pendiente:** portadas de ambos.
- [x] Tanda 1 de keywords (2026-10-07): `tasa-interna-de-retorno-tir-que-es-y-por-que-falla-en-innovacion` (TIR, 2.900/mes), `analisis-de-sensibilidad-que-es-y-como-hacerlo` (390/mes) y `simulacion-monte-carlo-que-es-y-cuando-usarla` (210/mes). Se enlazan entre sí y con el post de indicadores y el de Monte Carlo (caso). Ejemplos numéricos calculados y verificados (VPN 173, TIR 22,1%, punto de equilibrio ingresos 748, simulación 10.000 iteraciones: ~70% prob. de VPN negativo, ilustrativa). **Pendiente:** portadas. Siguientes tandas propuestas: energía (Ley 1715, UPME) e IA/servicios (capacitación, transferencia tecnológica, gestión de la innovación).
- [x] Tanda 2 (2026-10-10): 6 posts desde borradores `.docx` de Augusto (`simulacion-monte-carlo-evaluacion-innovacion`, `que-es-transferencia-tecnologica-empresas`, `metodologias-de-innovacion-empresas`, `gestion-de-la-innovacion-sistema-empresa-tecnologica`, `asesoria-proyectos-innovacion-colombia-donde-buscar`, `como-financiar-proyecto-innovador-colombia`). Cada uno con 2 `:::servicio` y `:::cta` cuyo botón secundario apunta a una subpágina de servicio (evaluación financiera ×5, beneficios tributarios ×1); sumados a `articulosRelacionados` de las 3 páginas de servicio. Se descartó la imagen del docx de Monte Carlo (captura de un caso con datos difuminados) y se quitó una mención sin fuente a «Connect» en el post de transferencia tecnológica. El Monte Carlo de innovación convive con `simulacion-monte-carlo-que-es-y-cuando-usarla` (genérico): se enlazan entre sí para no canibalizar. Portadas: 3 generadas (financiar, transferencia, Monte Carlo) y 3 recicladas de posts anteriores (metodologías ← «estructurar proyecto I+D+i», gestión ← «Monte Carlo con IA», asesoría ← «comparativo América Latina»); si se generan fotos propias, los prompts están en `docs/PROMPTS-PORTADAS-POSTS-NUEVOS.md`. Pendiente agregarlos a `public/llms.txt` cuando estén en producción.
- [x] Página `/recursos` (2026-10-10), desde el brief `Brief_pagina_recursos_augustoruiz.docx`: 5 lecturas numeradas, 5 lecturas más, 8 videos, 8 podcasts, 9 cursos y 3 recursos propios + cierre con CTA a `/contacto`. Datos en `lib/recursos.ts` (campo `image` opcional: las tarjetas sin `image` ni `logo` se muestran compactas). Menú (entre Blog y Medios), footer (Explorar), `lib/routes.ts` (sitemap), `llms.txt`, y enlazada desde `/blog` y `/prime-10`. Imágenes de video/podcast: la vista previa (`og:image`) de cada enlace, convertida a WebP 16:9 en `public/images/recursos/` (11 de 16); las 5 de YouTube (Damodaran, Dot CSV, AI In Context, Robert Miles, Stanford eCorner) llevan el logo de YouTube (`logo: "youtube"`). Pendiente de confirmar con Augusto: costo del curso AGI Strategy de BlueDot (la tarjeta dice «Costo por confirmar»). Revisar enlaces cada 6 meses (`sloanreview.mit.edu`, `stat110.hsites.harvard.edu` y `thecasecentre.org` dan 403 a clientes automáticos).
- [ ] **Al aprobar y publicar los 5 posts de la tanda del 2026-10-07** (TIR, sensibilidad, indicadores, desafíos de IA y `simulacion-monte-carlo-que-es-y-cuando-usarla`): reponer 3 enlaces internos que se quitaron de los posts del 2026-10-10 para no dar 404 → en `simulacion-monte-carlo-evaluacion-innovacion.md` (párrafo 2: «simulación Monte Carlo: qué es y cuándo usarla» → `/blog/simulacion-monte-carlo-que-es-y-cuando-usarla`; sección tornado: «análisis de sensibilidad: qué es y cómo hacerlo» → `/blog/analisis-de-sensibilidad-que-es-y-como-hacerlo`) y en `gestion-de-la-innovacion-sistema-empresa-tecnologica.md` (sección IA generativa: «desafíos de las empresas colombianas al adoptar IA generativa» → `/blog/desafios-adopcion-ia-generativa-empresas-colombianas`). Las páginas de servicio ya listan esos slugs en `articulosRelacionados` y los omiten solos mientras no existan.
- [x] Portadas nuevas (2026-10-05): los 7 posts tienen foto generada 4:3 (1200×900 JPG, <200 KB) en `public/blog/<slug>.jpg`, con `image`/`imageAlt` en el frontmatter; el post de Monte Carlo pasó de la foto de Augusto a la nueva.
- [x] Cuarto post publicado: `/blog/como-estructurar-proyecto-idi-beneficios-tributarios-colombia` (2026-09-08), `FAQPage` (5 preguntas) y `about` en `postFaqs`/`postAbout` de `app/blog/[slug]/page.tsx`, foto propia en `public/blog/` (IMG_8338, evento Uniandes sobre evaluación financiera con IA), `llms.txt` actualizado con los posts 3 y 4 que faltaban
- [x] Títulos acortados en 2 posts que un crawler SEO marcó "title too long" (2026-09-08): "Cómo estructurar...en Colombia" (92 car. con sufijo de marca) → "Cómo estructurar un proyecto de I+D+i trazable" (61 car.); "Crédito fiscal I+D+i y amortización en Colombia: qué cambia" (76 car.) → "Crédito fiscal I+D+i y amortización: qué cambia" (62 car.). El `title` del frontmatter alimenta a la vez `<title>`, H1 y `headline` del schema, así que un solo cambio corrige los tres.
- [x] **Causa raíz de los errores "schema.org validation error" arreglada** (2026-09-08, sitewide, no solo los posts nuevos). El schema global (`Person`, `WebSite`, `ProfessionalService`, `CollegeOrUniversity`) se emitía en un `<script>` aparte desde `app/layout.tsx`, y `articleSchema`/`serviceSchema` referencian esas entidades por `{"@id": "...#person"}` etc. Google resuelve `@id` entre distintos bloques JSON-LD del mismo documento, pero varios validadores de terceros (el crawler SEO que reportó el error) tratan cada `<script>` como un documento aislado y no resuelven la referencia — la marcaban rota en cada página que citaba `author`/`publisher`/`provider`. Fix: nuevo `globalSchemaNodes` en `lib/schema.ts`; se quitó el `SchemaScript` de `layout.tsx` y las 12 páginas (`/`, `/sobre`, `/contacto`, `/politica-privacidad`, `/blog`, `/blog/[slug]`, `/docencia`, `/medios`, `/prime-10` y los 3 `/servicios/*`) ahora incluyen `...globalSchemaNodes` en su propio array de schema, para que `SchemaScript` (que ya fundía todo en un solo `@graph`) emita un único `<script>` por página con todas las referencias resueltas localmente. Verificado con fetch + parse de las 15 rutas: 1 solo script cada una. Si el próximo crawl del SEO tool lo sigue marcando, el problema es otro (revisar campos requeridos por tipo, no las referencias @id).
- [x] `about` (CNBT, Minciencias, DIAN, países) en `BlogPosting` de ambos posts de beneficios tributarios + "Beneficios tributarios para I+D+i" en `knowsAbout` del `PersonSchema` + `inLanguage` en `WebSite` (2026-08-11)
- [x] Byline del autor en los posts del blog enlazado a `/sobre` (hero + sidebar) (2026-08-11)
- [x] Disclaimer YMYL ("no constituye asesoría tributaria/legal individualizada") en ambos posts de beneficios tributarios (2026-08-11)
- [x] `og:image` propio + `twitter:title/description` explícitos en `/blog/categoria/[categoria]` (heredaban los del home) (2026-08-11)
- [ ] Agregar `dateModified` diferente a `datePublished` en posts actualizados (ya soportado por el sistema, falta usarlo al editar posts) — **para los posts de beneficios tributarios en particular: revisar cada enero, cuando la DIAN publica el UVT del año**, y los equivalentes UTM/UIT/pesos de los países citados en el comparativo. Aunque las cifras no cambien, marcar `dateModified` como "revisado, sin cambios" mantiene la señal de frescura para Google y los motores de IA.
- [ ] Foto real en sidebar del blog post (actualmente usa iniciales "AR")
- [ ] Agregar más entidades a `sameAs` en PersonSchema — **necesita confirmación de Augusto**: ¿la cuenta TikTok @retro_ciencia y el show de Spotify de RetroCiencia son de su propiedad/operación directa? (no asumir); ¿existe ORCID o Google Scholar para la investigación doctoral?
- [x] Estadística "93% tasa de aprobación" acotada a "en mi práctica actual de consultoría" en `/servicios` y en el post, para no confundirse con el 85% (Inventta, 2015-2016) de `/sobre` (2026-08-11) — sigue sin fuente/fecha/muestra verificable si se quiere citar con más rigor
- [ ] Sin fecha "última actualización" visible en `/sobre`, `/servicios`, `/prime-10`, `/docencia` (sí la tienen `/politica-privacidad` y los posts del blog) — mecánico de agregar una vez se defina el patrón
- [x] `/blog/categoria/[categoria]` eliminada: el filtro por categoría ahora vive en `/blog?categoria=slug` (query param sobre la misma página) en vez de páginas casi-duplicadas por categoría — pedido explícito de Augusto, "no quiero una página extra". Se quitó de `sitemap.ts`, se actualizaron los enlaces en `BlogPostCard.tsx` y las referencias en `llms.txt`/`ESTRUCTURA.md`/`COMO-PUBLICAR.md` (2026-08-15)
- [x] 5 `<title>` recortados a menos de 65 caracteres (incluyendo el sufijo `" | Augusto Ruiz"` de 16 caracteres que agrega el template en `app/layout.tsx`) en `/blog`, los 2 posts de beneficios tributarios, `/prime-10` y `/servicios/beneficios-tributarios-innovacion` — hallazgo de auditoría SEO (2026-08-15)
- [ ] LCP móvil en 4.3s (PageSpeed Insights, 2026-08-11, sobre el sitio en producción) — Performance 84/100 en móvil, SEO 100/100. Insights de PSI: "Improve image delivery" (51 KiB) y "Render-blocking requests" (840ms). No es una regresión de esta sesión; queda pendiente investigar con más profundidad (Chrome DevTools Performance panel) qué recurso específico bloquea el render antes de tocar nada — priorizar sobre todo si el LCP no baja de 2.5s tras el próximo deploy.
- [ ] Copy del newsletter promete "cada semana" con solo 2 posts publicados en 2 días — decisión de Augusto: suavizar el texto o sostener la cadencia semanal en los próximos posts
- [ ] Sin política editorial/de corrección visible en el sitio
- [ ] Credenciales de Augusto más delgadas en `/prime-10` y `/docencia` que en `/sobre` — falta franja de crédito consistente
- [ ] Actualizar `/medios` con apariciones reales (URLs reales, no `#`)
- [ ] Considerar agregar `VideoObject` schema si hay charlas en YouTube

#### Auditoría SEO/GEO del 2026-08-15 (4 especialistas en paralelo, Tier 0 — solo código fuente)

Scores: **Search SEO 87/100 (B+)** · **AI Visibility 82/100 (B)**.

Aplicado en esa sesión:
- [x] `/politica-privacidad` agregada a `staticRoutes` en `app/sitemap.ts` — tenía `robots: index:true` y canonical propio pero estaba fuera del sitemap (2026-08-15)
- [x] Meta description de la home recortada de 208 a ~157 caracteres en `app/page.tsx` (2026-08-15)
- [x] 4 AI crawlers explícitos agregados a `app/robots.ts`: `OAI-SearchBot` (ChatGPT Search), `Applebot-Extended`, `Amazonbot`, `Meta-ExternalAgent`. Ya pasaban por la regla `*` — esto es blindaje ante un futuro cambio del wildcard, no un desbloqueo (2026-08-15)
- [x] `SchemaScript` unificado en un solo `@graph` por documento (2026-08-15)
- [x] `courseListSchema()` + 6 nodos `Course` en `/docencia` — sin `hasCourseInstance`/`startDate`, se mantiene la omisión deliberada de fechas no confirmadas (2026-08-15)
- [x] Enlace a `dian.gov.co` en el paso 4 de `que-es-un-beneficio-tributario-colombia.md` — era la única entidad citada como autoridad sin fuente enlazada, a diferencia de Minciencias y Minambiente (2026-08-15)

**Enlazado interno + reposicionamiento del post de beneficios tributarios (2026-09-03)**

Origen: datos de Search Console. `beneficios tributarios para empresas en colombia` acumulaba
50 impresiones en posición 44,1 con 0 clics, mientras `que es el beneficio tributario` estaba en
posición 10,0. El post tenía el calificador "para empresas" solo en el cuerpo, no en title/H1/meta.

- [x] `lib/inline-text.tsx`: `renderInlineText` extraído de `PostBody.tsx` (donde estaba encapsulado) a módulo compartido, más `stripInlineLinks` para el JSON-LD. Desbloquea enlaces internos dentro de strings de datos (FAQ, intro de servicio, descripciones de tarjeta, timeline) que antes se renderizaban como texto plano y no admitían un `<a>`
- [x] `faqSchema()` pasa las respuestas por `stripInlineLinks` — si no, los corchetes Markdown viajaban literales al `FAQPage`
- [x] Post retitulado: `¿Qué es un beneficio tributario en Colombia?` → `Beneficios tributarios para empresas en Colombia` (48 car., 63 con el sufijo del template). **El slug NO cambia** — no vale la pena una redirección por esto. La variante definicional se preserva como H2 `¿Qué es un beneficio tributario?`, que además alimenta el TOC y el `FAQPage`
- [x] H2 `¿Quién puede acceder?` → `¿Qué empresas pueden acceder a estos beneficios?` (entidad "empresas" en encabezado)
- [x] 9 enlaces internos contextuales hacia `/blog/que-es-un-beneficio-tributario-colombia` desde home, `/servicios`, `/servicios/beneficios-tributarios-innovacion`, `/sobre` y el post comparativo. Anchors todos distintos; solo 1 de 9 usa la forma exacta de la keyword
- [x] 4 enlaces contextuales hacia `/servicios/beneficios-tributarios-innovacion` desde `/sobre`, `/servicios` y los dos posts
- [x] Anchor genérico "Ver el servicio completo" (repetido 3× en `/servicios`) reemplazado por etiquetas descriptivas por destino (`serviceCtaLabels`)
- [x] Primer uso real de `dateModified` en un post — cierra parcialmente el pendiente de más abajo

**Auditoría SEO/GEO y correcciones derivadas (2026-09-03)**

Auditoría read-only sobre el build local (13 páginas + robots/sitemap/llms.txt), 4 especialistas
en paralelo, 36 hallazgos únicos. Puntajes: **Search SEO 80/100 (B)**, **AI Visibility 75/100 (C)**.
El puntaje **excluye rendimiento**: el snapshot es del dev server y CWV solo se puede medir en
producción con PSI/CrUX.

- [x] `lib/routes.ts`: fuente única de la fecha real por ruta. El label "Última actualización" estaba hardcodeado como el literal `"agosto de 2026"` en 6 archivos, idéntico en 8 páginas con ritmos de cambio distintos (`/medios` y una página de servicio tributario no envejecen igual). Era frescura falsa. Ahora sale del mismo dato que el `<lastmod>` del sitemap, vía `<LastUpdated>`, y se emite como `<time dateTime>`
- [x] Descripción del `@id` `evaluacion-financiera-innovacion#service` sincronizada entre la página y el stub de `hasOfferCatalog`. Quedó desincronizada en el commit `94088d5`: el mismo nodo se describía distinto según desde dónde se leyera
- [x] `provider` → `founder` en `professionalServiceSchema`. `provider` no es propiedad válida de Organization —va en Service, apuntando al revés— así que los parsers la ignoraban y el vínculo Persona↔Organización se perdía. Añadido el recíproco en `personSchema.worksFor`
- [x] `telephone` y `contactPoint` en `professionalServiceSchema` (el `address` con solo `addressCountry: CO` que se añadió aquí se retiró después: ver comentario en `lib/schema.ts`, negocio de área de servicio multi-país), leyendo `WHATSAPP_NUMBER` de `lib/site.ts`. **No se declara `addressLocality`**: la prosa dice "presencia activa en Medellín y Bogotá", que no es una dirección comercial registrada, e inventarla sería falsear el NAP
- [x] El dropdown "Servicios" del navbar se renderiza siempre y se oculta por CSS. Estaba dentro de un `{servicesOpen && ...}`, así que **los 4 enlaces —incluido `/servicios`— no existían en el HTML servido de ninguna página**: el slot de nav con más autoridad no pasaba nada a las páginas de servicio. No había huérfanas porque el footer los lleva
- [x] Anchor `consultoría tributaria para empresas` usado por primera vez en el sitio (en `/sobre`). La auditoría detectó que la frase exacta que debe rankear esa página no se usaba como anchor ni una vez, pese a aparecer dos veces en su propio cuerpo

Verificado en navegador: enlaces de nav ya en el HTML servido de las 13 páginas, fechas variando
por página, `provider` ausente del JSON-LD y el dropdown abriendo y cerrando bien (con `tabIndex`
volviendo a 0 solo cuando está abierto).

Pendiente, **bloqueado por datos que solo tiene Augusto**:
- [ ] `sameAs` de `personSchema` sin ORCID / Google Scholar / perfil docente Uniandes — hallazgo levantado de forma independiente por el especialista GEO y el de schema. "Augusto Ruiz" es un nombre ambiguo y todo el posicionamiento descansa en credenciales de investigación; sin anclas académicas los motores de IA no pueden desambiguar la entidad. **No inventar URLs.**
- [ ] Cifra "93% de aprobación" sin denominador ni ventana temporal, repetida en 3 lugares (`app/servicios/beneficios-tributarios-innovacion/page.tsx:124,132` y `que-es-un-beneficio-tributario-colombia.md:91`). Es el mejor dato original del sitio —justo lo que los motores de IA citan— pero sin "sobre N proyectos entre 20XX-20XX" se descarta como marketing.
- [ ] Registro DNDA de PRIME-10 afirmado 4 veces sin número de registro verificable (`lib/schema.ts`, `llms.txt`, `/prime-10`)
- [ ] Título "…en LatAm 2026" ancla un año fijo (`beneficios-tributarios-idi-america-latina-comparativo.md:2-5`) — decisión editorial: o refresco anual comprometido, o desanclar y dejar que la columna "Vigencia" comunique actualidad
- [ ] `dateModified` estrenado en `que-es-un-beneficio-tributario-colombia` (2026-09-03); falta adoptarlo como práctica en el resto del feed. Con contenido normativo (UVT, cupos, prórrogas) esto envejece rápido

Sin verificar (`needs_api`, requieren el sitio en vivo o APIs no disponibles):
- [ ] **Si el CDN/Vercel bloquea a los AI crawlers pese a `robots.ts`** — potencialmente el hallazgo de mayor impacto: invalidaría todo el trabajo GEO. Verificar con `curl -A "GPTBot" -I https://www.augustoruiz.org/` o en el panel de Vercel → Firewall/Bot Protection
- [ ] Core Web Vitals de campo y mobile-friendliness renderizado (sin PSI ni Playwright en esa sesión)
- [ ] `og:image` de los dos posts del blog: en el snapshot del dev server resuelve a `http://localhost:3000/...` (ruta por convención `app/blog/[slug]/opengraph-image.tsx`), mientras el resto del sitio emite la URL de producción. Puede ser artefacto del entorno o real. Verificar tras desplegar: `curl -s https://www.augustoruiz.org/blog/que-es-un-beneficio-tributario-colombia | grep 'og:image'`. Si sale localhost, las tarjetas de LinkedIn/WhatsApp de los dos posts salen rotas (2026-09-03)
- [ ] Vigencia del enlace OCDE citado en el comparativo — dio 403, probablemente anti-bot y no enlace roto
- [ ] Rich Results Test sobre `/`, `/blog/[slug]`, `/prime-10`, `/servicios`, `/docencia`

#### Rendimiento móvil — PageSpeed del 2026-08-15 (Moto G Power emulado, 4G lento)

Punto de partida: **Rendimiento 78**, FCP 2,6 s, **LCP 4,4 s**, TBT 40 ms, CLS 0, SI 4,9 s.
Accesibilidad 89, Prácticas recomendadas 100, SEO 100.

Diagnóstico real (**no** era peso de imágenes, que fue la hipótesis inicial equivocada
al medir con caché caliente — el culpable principal era JS de terceros):

| Hallazgo de PSI | Coste |
| --- | --- |
| Google Tag Manager | **161,6 KiB**, 67,4 sin usar, + reflow forzado de 37 ms |
| CSS que bloquea el renderizado | 450 ms de ahorro estimado |
| Fuentes en la ruta crítica | 46,3 KiB + 22,7 KiB, cadena máxima de 834 ms |
| Logos del carrusel | 51 KiB desperdiciados (se sirven a 384 px para mostrarse a 160) |
| Polyfills de JS heredado | 12 KiB |

Aplicado:
- [x] **GTM diferido**: `dataLayer`, la cola de consentimiento y `gtag('config')` se definen
  inline de inmediato (no se pierde ningún evento), pero el script remoto solo se inyecta
  con `requestIdleCallback` o en la primera interacción del usuario, lo que ocurra primero.
  Verificado en el build: 0 etiquetas `<script src="googletagmanager">` en el HTML inicial (2026-08-15)
- [x] **Open Sans como fuente variable**: se quitó el array `weight` — al omitirlo, next/font
  sirve UN archivo variable en vez de cinco estáticos. El peso 300 no se usaba en ningún
  sitio (0 ocurrencias de `font-light` en el código) (2026-08-15)
- [x] **`browserslist` en package.json** apuntando a navegadores modernos, para que el build
  deje de transpilar features que ya son estándar (2026-08-15)
- [x] **`quality={50}` en los logos del carrusel** — se muestran a 160 px, en escala de grises
  y al 60% de opacidad; no justifican la calidad por defecto (2026-08-15)

**Pendiente de medir**: hay que volver a correr PageSpeed sobre producción para conocer el
efecto real. No se puede estimar desde el código, y el dato de campo (CrUX) es un promedio
móvil de 28 días, así que tardará en reflejar los cambios.

No aplicado a propósito: quitar las cursivas de las fuentes ahorraría bytes, pero `italic`
se usa en 4 sitios reales (`/docencia` incluso con `font-heading italic`), así que
eliminarlas dejaría que el navegador las simule con inclinación sintética — degrada la
tipografía y es una decisión de diseño, no técnica.

#### Accesibilidad — hallazgos de Lighthouse del 2026-08-15 (puntuación 89)

- [x] `aria-label` sobre un `<div>` genérico está **prohibido por ARIA** y los lectores de
  pantalla lo ignoran: las 6 filas de estrellas de `TestimonialsSection` ahora llevan
  `role="img"` (2026-08-15)
- [x] Enlaces sin nombre reconocible: las tarjetas de blog envuelven solo un icono
  decorativo, sin texto; se les añadió `aria-label={post.title}` (2026-08-15)
- [x] Enlaces con el mismo texto y distinto destino: el enlace del hero decía "beneficios
  tributarios" igual que la etiqueta de categoría del blog. Se amplió a "beneficios
  tributarios por inversión en I+D+i" (2026-08-15)
- [x] **Contraste insuficiente** en `text-muted-foreground`: el token era `#64748B`
  (slate-500), que daba 4,76:1 sobre blanco —pasaba— pero solo **4,24:1 sobre `bg-muted`
  (`#EEF2FA`)**, por debajo del 4,5:1 que exige WCAG AA. Por eso solo fallaba en la sección
  de servicios de la home: es donde ese gris cae sobre el fondo azulado. Cambiado a
  **`#475569` (slate-600)** → 6,75:1 sobre `bg-muted` y 7,58:1 sobre blanco (AAA).
  Se eligió slate-600 en vez de un valor apenas suficiente (`#5A6A80`, 4,92:1) para tener
  margen ante futuros ajustes de fondo. Verificados los 3 únicos fondos donde aparece el
  token: `#eef2fa` (6,75), `#f8faff` (7,26) y `#ffffff` (7,58); 107 usos en 8 páginas,
  0 fallos (2026-08-15)

#### Auditoría GEO del 2026-08-15 — keywords "consultoría / asesoría / consultor beneficios tributarios"

Auditoría sobre el **sitio en vivo** con objetivo comercial explícito. AI Visibility para
ese nicho: **78/100 (C+)**. Diagnóstico: el sitio respondía muy bien la consulta
informativa ("¿qué es un beneficio tributario?") pero no la **transaccional**
("¿quién me asesora?"). El H1, el `<title>` y el `Service` schema ya usaban el vocabulario
de búsqueda correcto — el hueco era de redacción, no de infraestructura.

Verificado en vivo y **descartado como problema**: GPTBot, ClaudeBot, PerplexityBot y
OAI-SearchBot reciben **200 OK** en `https://www.augustoruiz.org/`. El CDN no los bloquea.

Contexto competitivo (búsqueda real, 2026-08-15): para estas consultas aparecen EY, PwC,
AM&C, Russell Bedford y Cidei — todas *firmas*. augustoruiz.org no aparecía en ninguna. La
consulta ganable no es "mejores firmas de beneficios tributarios" sino "consultor
especializado en beneficios tributarios I+D+i Colombia", donde el rigor académico y el
foco en Minciencias/CNBT son ventaja.

Aplicado:
- [x] **Frase ancla de entidad** en el intro de `/servicios/beneficios-tributarios-innovacion`: ahora abre con sujeto explícito ("Augusto Ruiz es consultor en beneficios tributarios en Colombia…"). Antes describía el servicio sin nombrar a nadie, y ese es justo el patrón (entidad + servicio + geografía) que un motor de IA necesita extraer (2026-08-15)
- [x] **2 FAQs transaccionales al inicio del array** (el orden importa para la extracción): "¿Quién ofrece consultoría en beneficios tributarios en Colombia?" y "¿Cómo elijo un consultor de beneficios tributarios?". La segunda permite definir los criterios de selección en los que Augusto gana. Ambas usan solo datos ya verificables en el sitio — sin inventar años de experiencia ni nº de proyectos (2026-08-15)
- [x] **Artículos 256 y 256-1 del Estatuto Tributario** citados en el FAQ de I+D+i de la página comercial; antes la cita normativa vivía solo en el blog, obligando al motor a cruzar dos URLs (2026-08-15)
- [x] **Mención en el hero del home** con enlace interno a la página de servicio (2026-08-15)

Pendiente (ítem 3 del plan, **bloqueado por datos de Augusto**):
- [ ] Bloque de atributos comparables en la página de servicio: años de experiencia, nº de proyectos gestionados, cobertura geográfica. Son los atributos discretos que un motor de IA necesita para incluir la entidad en una respuesta tipo lista comparativa. Sin ellos es difícil aparecer junto a EY/PwC.

Anotado sin acción: los testimonios muestran **5 estrellas fijas e idénticas** para los 6 casos (`components/sections/TestimonialsSection.tsx:63-69`) sin fuente de rating real. Correctamente **no** hay `AggregateRating`/`Review` en el JSON-LD —eso está bien y debe seguir así mientras no exista una fuente verificable— pero el elemento visual en sí puede leerse como reseña simulada. Vale la pena reconsiderarlo con Augusto.

#### Auditoría SEO + GEO del home (daniel-seo-audit) — 2026-09-23

Puntaje 49/70. Aplicado:
- [x] Title del home → `Consultoría de Innovación y Beneficios I+D+i | Augusto Ruiz` (59). **No** se añade "en Colombia" al title: es el diferenciador de `/servicios` (commit `8226c3c`); "Colombia" va en la meta description, que ahora cierra con CTA
- [x] `googleBot`: `max-image-preview: large` y `max-video-preview: -1` junto al `max-snippet: -1` que ya había (`app/layout.tsx`)
- [x] Nombre único del servicio: "PRIME-10 Assessment" (quitado "Decision Assessment" de `ServicesSection` y `ContactForm`)
- [x] Tarjeta de IA del home: "Formación corporativa en IA" sin enlace → "Capacitación en IA generativa" enlazada a `/servicios/capacitacion-ia-generativa`; mismo label en el footer
- [x] `BlogPostCard` acepta `headingLevel` (h2 por defecto); en el home, h3
- [x] H2 duplicado "PRIME-10™" del banner renombrado
- [x] Nuevas secciones `ParaQuienSection` y `ComoTrabajoSection`
- [x] FAQ del home de 4 a 9 preguntas (costo sin cifra, duración PRIME-10, cobertura, pymes y beneficios, formato de la capacitación IA). El `FAQPage` sale del mismo array
- [x] Correo público único `proyectos@augustoruiz.org` en `llms.txt` y `/contacto` (decisión de Augusto, 2026-09-23). El institucional sigue en `/politica-privacidad` porque describe a dónde envía el formulario los datos: cambiarlo ahí solo si cambia ese envío
- [x] Trabajo remoto confirmado por Augusto: la FAQ de cobertura lo afirma
- [x] `llms.txt`: quitados los dos superlativos propios ("uno de los consultores… más especializados"), la cifra sin fuente "3 veces más probabilidad de obtener financiación" y "Diagnóstico de madurez… con PRIME-10", que contradecía "no es un modelo de madurez"

Pendiente, **bloqueado por datos de Augusto**:
- [x] **Años de experiencia contradictorios** — resuelto 2026-10-07: Augusto confirmó **15 años**. Unificado en `app/page.tsx` (FAQ), `public/llms.txt`, `public/llms-full.txt`, `components/sections/StatsSection.tsx`, `components/AutoridadConsultor.tsx` y la tabla de la sección 1. Ya no debe aparecer "10 años" en ningún sitio
- [ ] **Al publicar los posts de TIR, simulación Monte Carlo e indicadores financieros:** reponer en `content/blog/monte-carlo-ia-generativa-lecciones-proyectos-innovacion.md` tres enlaces internos que se revirtieron para no dar 404 (la lista del párrafo "Un modelo determinístico…" enlaza `TIR` → `/blog/tasa-interna-de-retorno-tir-que-es-y-por-que-falla-en-innovacion` y `simulación de Monte Carlo` → `/blog/simulacion-monte-carlo-que-es-y-cuando-usarla`; y tras "no se puede auditar" una frase que enlaza `/blog/indicadores-financieros-evaluar-proyecto-innovacion-colombia`). También agregar cada post nuevo a `public/llms.txt` y mover su fila a "Publicados" en `docs/PLAN-CONTENIDO-BLOG.md`
- [ ] 93 %: además de los sitios ya listados arriba, aparece en el hero (label "Beneficios Tributarios", sin "aprobación"), en `ServicesSection` y en `llms.txt`. Con N y periodo, añadir también una FAQ en el home
- [ ] Casos con métrica (2–3) para reforzar el bloque de testimonios; enlaces a la fuente de cada testimonio (LinkedIn)
- [ ] Rango de precio o "desde" si quiere publicarlo (la FAQ de costo hoy no da cifra)

**Caída del post de beneficios tributarios, de página 1 a 2 (2026-09-24)**

Origen: la query `beneficios tributarios para empresas en colombia` pasó de página 1 a página 2.
El retitulado del 2026-09-03 NO es la causa (la subió desde la posición 44), así que no se
revirtió. Auditoría: Search SEO ~78 (C+), AI Visibility ~74 (C); todo lo técnico en pass.
Sospechosos: los 2 bloques `:::servicio` insertados a mitad del artículo el 2026-09-15 (`96bc502`)
—5 llamados al mismo servicio en una guía YMYL, uno con "93% DE APROBACIÓN"— y canibalización
con `/servicios/beneficios-tributarios-innovacion` ("Consultoría en Beneficios Tributarios
**para Empresas** I+D+i").

- [x] Quitados los 2 bloques `:::servicio` del post; queda solo el `:::cta` final. Quitada también la frase del 93% de la conclusión. **Los otros 3 posts conservan sus bloques a propósito**: cambiar solo este post aísla la causa. Si se recupera en 2-4 semanas, aplicar el mismo criterio al resto
- [x] Tabla-resumen tras la intro (beneficio · valor · régimen y entidad), para extracción directa por Google e IA
- [x] Beneficios que faltaban frente a la propia fuente citada (Minciencias, "¿Cuáles son?"): personal con doctorado (30% o crédito del 50% para MiPymes, vinculación posterior al 25-05-2019), donaciones al Fondo Francisco José de Caldas (30%), honorarios de investigadores e IVA en importación de equipos para centros reconocidos
- [x] `dateModified` → 2026-09-24 (edición real del día; no se retrofechó el 2026-09-15)
- [x] `articleSchema()`: `@id` `…/blog/{slug}#article` e `image` como `ImageObject` 1200×630. UPME y ANLA añadidas al `about` del post

Pendiente:
- [ ] **Confirmar la canibalización en Search Console**: Rendimiento → filtrar la query → pestaña Páginas. Si aparecen el post y el servicio alternándose, quitar "para Empresas" del title del servicio. Ojo: ese title se armó el 2026-08-26 para "consultoría beneficios tributarios" y tiene que seguir cubriendo "consultoría tributaria para empresas"
- [ ] **Citas legales (requiere a Augusto)**: el post cita el art. 258 ET para el descuento del 30% y `llms.txt` cita los arts. 256 y 256-1 para el mismo régimen. Probablemente el 256 es el sustantivo y el 258 el del traslado de excedentes. Falta mencionar la Ley 2277/2022 y la Ley 2099/2021 (modificó la Ley 1715)
- [ ] 93%: ya no está en este post. Sigue en el servicio, en `llms.txt` y en los badges de `como-estructurar-…` y `…-comparativo`

**Title del post revertido por decisión del usuario (2026-09-29)**

- [x] Title y H1 vuelven a `Beneficios tributarios para empresas en Colombia`, ahora **sin el sufijo** " | Augusto Ruiz" en el `<title>`. Para eso se agregó el campo opcional `titleNoSuffix: true` al frontmatter (`lib/posts.ts`), que en `generateMetadata` pasa a `title: { absolute }`. Los demás posts no cambian. El contenido ampliado del 2026-09-26 se mantiene; `dateModified` no se movió porque solo cambió el title. Trade-off: "qué son" sale del title, así que la búsqueda "qué es un beneficio tributario" depende del H2 y de la definición inicial

**Ajuste de intención del mismo post frente al SERP (2026-09-26)**

Origen: dos días después de la limpieza, el post aparecía en la página 3 para
`que es un beneficio tributario en colombia` y para `beneficios tributarios para empresas en colombia`.
Análisis del SERP de ambas búsquedas (página 1): la intención es **amplia**. El AI Overview y los
resultados (Soluciones Legales, Nu, Punto Estratégico, INCP, DIAN, Minciencias) listan todo el
universo de beneficios: I+D+i, energía, empleo, economía creativa, zonas francas, IVA en activos y,
para la búsqueda "qué es", también personas naturales. El post solo cubría I+D+i y energía/ambiente,
así que Google lo leía como una respuesta parcial. Dato relevante: páginas con autoridad comparable
o menor (Soluciones Legales, Punto Estratégico) están en página 1, así que el límite aquí es la
cobertura de intención, no solo la autoridad.

- [x] Title y H1: `Beneficios tributarios para empresas en Colombia: qué son y cuáles hay`. Recupera "qué son" para la búsqueda definicional (estaba en posición 10 con el title original) sin perder la frase exacta de la búsqueda de empresas
- [x] La intro abre con la definición (candidata a snippet) y la tabla-resumen pasa de 6 a 12 filas
- [x] H2 nuevo `Otros beneficios tributarios para empresas en Colombia`: primer empleo 120% (art. 108-5 ET, tope 115 UVT/mes), discapacidad 200% (art. 31 Ley 361/1997), mujeres víctimas de violencia 200% hasta 3 años (art. 23 Ley 1257/2008), IVA en activos fijos reales productivos (art. 258-1 ET), donaciones a ESAL 25% (art. 257 ET), CoCrea 165% (art. 180 Ley 1955/2019, mod. Ley 2277/2022), zonas francas 20% sobre ingresos de exportación con plan de internacionalización (art. 240-1 ET, mod. Ley 2277/2022), más una mención al Régimen Simple. Fuente enlazada: inventario de beneficios de la DIAN
- [x] H2 nuevo `¿Y las personas naturales?`: un párrafo (pensión voluntaria, AFC, dependientes, medicina prepagada; límite global del 40% y 1.340 UVT)
- [x] 2 FAQs nuevas en `postFaqs` (FAQPage): "¿Qué es un beneficio tributario?" y "¿Cuáles son los beneficios tributarios para las empresas en Colombia?", ambas en "Más preguntas" de Google. Nota: las FAQ de los posts solo van en el JSON-LD, no se renderizan como bloque visible; su contenido está en el cuerpo
- [x] Entrada del post en `llms.txt` actualizada
- [ ] **Validación de Augusto** de las cifras nuevas (se verificaron en la norma y en fuentes secundarias, pero es contenido YMYL)
- [ ] **No tocar el post durante 3-4 semanas.** Pedir indexación en Search Console y medir la posición media en GSC (no en búsquedas personalizadas)
- [ ] Si a las 4 semanas no entra a página 1: el límite es la autoridad. Enlaces desde `.edu.co`, CvLAC y prensa (prioridad #1 de `docs/ESTRATEGIA-POSICIONAMIENTO-COLOMBIA.md`) y posts satélite que enlacen a este (primer empleo, donaciones, zonas francas, exenciones tributarias)

### Nuevos posts recomendados (por intención de búsqueda)
- "evaluación financiera de proyectos de innovación Colombia" 
- "cómo acceder a fondos Minciencias pymes"
- "simulación Monte Carlo proyectos de innovación"
- "opciones reales vs VPN en innovación"
- "IA generativa en empresas colombianas — casos de uso"
- "PRIME-10 qué es y cómo funciona"

---

## 13. Cómo agregar un nuevo post al blog

**Flujo acordado con el usuario:** Daniel/Augusto envía a Claude **solo el título y el
texto** del artículo (y opcionalmente la categoría). Claude hace todo lo demás:

1. Elige el slug (nombre de archivo) con la keyword principal.
2. Redacta `excerpt` y `metaDescription` (150–160 caracteres).
3. Formatea el cuerpo en Markdown: `##` para secciones, `:::destacado` para datos
   clave, listas, y **siempre cierra con un bloque `:::cta`** — el canal principal es
   WhatsApp (`https://wa.me/573005348153?text=...`).
4. Asigna la fecha del día. Si es una actualización de un post viejo, agrega `dateModified`.
5. Corre `npm run build` y verifica el post en preview antes de darlo por publicado.
6. Si algo estructural cambia, actualiza este documento y `ESTRUCTURA.md` en el mismo turno.

Instrucciones detalladas y el template completo viven en
**`content/blog/COMO-PUBLICAR.md`** (fuente de verdad — mantenerla sincronizada con
este resumen).

Al crear el archivo en `content/blog/slug-con-keyword.md` no hay que tocar nada más: el
post aparece automáticamente en el grid de previews de `/blog`, en su página de
categoría, en el sitemap, con imagen OG generada y con schema `BlogPosting`. Lo que
**no** es automático (revisar checklist completo en 8.1-C): el color de categoría en
`BlogPostCard.tsx` si es una categoría nueva, mover la fila en
`docs/PLAN-CONTENIDO-BLOG.md`, y los links `[texto](url)` a fuentes si el post las cita.

---

## 13.1 WhatsApp e integraciones (desde 2026-07-06)

- **WhatsApp es el canal principal de contacto.** Número: `+57 300 5348153`, centralizado en `lib/site.ts` (`WHATSAPP_NUMBER` + `whatsappUrl()`). Botón flotante en todo el sitio + botones "Contáctame por WhatsApp" en hero, servicios, PRIME-10, CTA final de home y contacto. El formulario de `/contacto` se conserva como alternativa.
- **Newsletter → Google Sheets**: `/api/newsletter` hace POST a un Google Apps Script (`GOOGLE_SHEETS_WEBHOOK_URL`) que agrega el correo como fila en una hoja. El usuario decide qué extensión de Sheets usa para enviar correos desde ahí.
- **Contacto → Web3Forms + Google Sheets**: `ContactForm.tsx` envía el mensaje por Web3Forms **desde el navegador** (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, ligada al correo `proyectos@augustoruiz.org`) — confirmado que su plan gratuito rechaza peticiones hechas desde el servidor (403, requiere plan Pro). `/api/contact` solo valida, aplica rate limit y guarda cada envío como fila en una hoja de Google Sheets aparte (opcional, `GOOGLE_SHEETS_CONTACT_WEBHOOK_URL`, best-effort pero con `await` y timeout de 8 s: sin await, Vercel congela la función al responder y el fetch a Apps Script se corta, la fila nunca llegaba).
- Pasos de configuración completos de ambas integraciones: **`docs/INTEGRACIONES.md`**.

---

## 13.2 Reporte mensual de desempeño (desde 2026-09-08)

Cada mes se le entrega a Augusto un **PDF de desempeño digital**: un dashboard multipágina
que cuenta cómo evolucionó el sitio en Google y en las respuestas de IA. La skill
**`.claude/skills/reporte-mensual/`** automatiza el proceso completo.

- **Cómo se dispara:** pedir "el reporte de [mes]" o entregar los CSVs. Claude invoca la skill.
- **Insumos:** exportaciones de Search Console (Rendimiento + Funciones de búsqueda → IA
  generativa) y el Informe panorámico de GA4, todas con el rango del mes.
- **Salida:** PDF carta de ~11 páginas con la identidad del sitio (navy `#0E1C3D`), gráficos
  en SVG y narrativa orientada a cliente.
- **Piezas:** `SKILL.md` (procedimiento, voz, reglas de honestidad), `scripts/build-report.js`
  (renderiza un JSON de bloques a HTML), `scripts/charts.js` (gráficos), `scripts/report.css`
  (estilos de impresión), `scripts/render-pdf.ps1` (HTML → PDF vía Edge headless) y
  `ejemplos/2026-08.json` (el reporte de agosto 2026, plantilla de referencia).

**Regla editorial central:** el reporte vende la *trayectoria*, nunca infla el número. Siempre
cierra con una sección honesta que nombra el volumen absoluto. El sitio es joven y los números
son pequeños; reconocerlo es lo que hace creíble el resto.

**Recomendación permanente:** la publicación continua del blog. En agosto 2026, 22 de las 26
citas en IA (85%) vinieron de los dos artículos del blog, no de las páginas de servicio.

---

## 14. Keywords estratégicas por prioridad

### Tier 1 — Keywords de conversión (máxima prioridad)
- "consultoría en innovación empresarial Colombia"
- "consultoría en innovación tecnológica Colombia"
- "consultor innovación Colombia"
- "consultoría en innovación para pymes Colombia"
- "consultoría innovación Medellín"
- "consultoría innovación Bogotá"

### Tier 2 — Keywords de metodología / expertise
- "evaluación financiera innovación"
- "modelos probabilísticos innovación"
- "opciones reales innovación"
- "simulación Monte Carlo proyectos"
- "PRIME-10 assessment"
- "incertidumbre tecnológica evaluación"

### Tier 3 — Keywords long-tail / informacionales
- "cómo elegir consultoría en innovación Colombia"
- "tipos de consultoría en innovación"
- "fuentes de financiación innovación Colombia"
- "Minciencias convocatorias pymes"
- "IA generativa organizaciones Colombia"
- "evaluación financiera proyectos I+D"

### Keywords de marca (GEO)
- "Augusto Ruiz consultor innovación"
- "Augusto Ruiz PRIME-10"
- "Augusto Ruiz Uniandes EAFIT"

---

## 15. Principios de contenido del blog

Toda pieza de contenido debe seguir estos principios alineados con E-E-A-T:

1. **Experiencia**: incluir ejemplos y datos de proyectos reales asesorados
2. **Expertise**: referenciar metodologías propias (PRIME-10, Monte Carlo) y el contexto doctoral
3. **Autoridad**: mencionar Uniandes y EAFIT en el byline; citar investigación propia
4. **Confianza**: incluir datos con fuentes, CTAs a consulta gratuita (sin presión), checklist verificables
5. **Contexto LATAM**: adaptar siempre al ecosistema colombiano (mencionar Minciencias, iNNpulsa, etc.)
6. **CTA en cada post**: mínimo 1 bloque `cta` tipo que dirija a `/contacto` o `/servicios`

---

*Este documento debe actualizarse cuando cambien: la estrategia de posicionamiento, los servicios ofrecidos, la arquitectura del proyecto, o cuando se agreguen capacidades técnicas nuevas (CMS, analytics, etc.).*

---

## Tanda de 7 artículos en revisión (2026-09-29)

Siete borradores para aprobación de Augusto, fuera del repositorio (`Descargas/Articulos_para_aprobacion_Augusto/`, en Word y Markdown). Ninguno está publicado.

- **Datos de búsqueda** (Ubersuggest, Colombia): simulación monte carlo 210/mes (MX 260, PE 260, CL 110), transferencia tecnológica 170, design thinking 12.100, stage gate 110, gestión de la innovación 50, capital semilla colombia 70, metodologías de innovación 70. Las consultas con "consultoría" o "asesoría" casi no tienen volumen. Volúmenes bajos y redondeados: sirven para comparar temas, no para proyectar visitas.
- **Fusión en el plan de contenido:** el artículo #3 ("Por qué el VPN y la TIR fallan") se absorbió en el #4 (Monte Carlo), que cubre ambos temas. Slug final: `simulacion-monte-carlo-evaluacion-innovacion`.
- **PRIME-10 en los textos nuevos** se describe como en `/prime-10` y `llms.txt`: metodología de evaluación financiera probabilística en cinco fases, no un modelo de madurez. La descripción de "10 dimensiones de madurez" de la sección 7 de este documento está desactualizada.
- **Cifra del 93 %:** no se usa en ninguno de los artículos nuevos (riesgo E-E-A-T marcado por la auditoría). El artículo de beneficios tributarios va sin bloques `:::servicio`, coherente con la prueba del 2026-09-24.
- **Referencias verificadas** (artículo 4: ET arts. 256, 256-1 y 258 en la Secretaría del Senado; artículo 5: Cooper 1990 y 2008 vía Crossref, ISO 56002:2019, Manual de Oslo 2018, NIST AI RMF; artículo 7: Ley 789 de 2002 art. 40 y Ley 2069 de 2020). Dos DOI/páginas (Wiley, ISO) responden 403 a acceso automatizado, pero existen (comprobadas por Crossref y buscador).
- **Pendiente antes de publicar:** aprobación de Augusto, fotos 4:3 y orden de publicación (los artículos se enlazan entre sí; un enlace a un post no publicado da 404). No cubren aún los clústeres prioritarios de la estrategia: rechazos ante el CNBT, tipología, TIDIS, UPME/ANLA.

- **Post de Augusto agregado (2026-10-01):** `content/blog/monte-carlo-ia-generativa-lecciones-proyectos-innovacion.md`, texto corregido por él (11 proyectos de su curso en el Nodo de Innovación de Uniandes). Título SEO elegido: "Monte Carlo con IA: lecciones de 11 proyectos" (acortado 2026-10-11 para que con el sufijo " | Augusto Ruiz" quede en ≤60 caracteres) (el título original, "La IA construye el modelo; la decisión sigue siendo humana", queda como idea central dentro del texto). Categoría *Casos de estudio*. Verificadas sus dos referencias (Savage 2009; McGrath y MacMillan, HBR 1995). Pendiente: foto 4:3 (cae al bloque de marca), enlazar hacia el pilar `simulacion-monte-carlo-evaluacion-innovacion` cuando se publique.
- **Títulos acortados (2026-10-11):** el `<title>` lleva el sufijo " | Augusto Ruiz" (15 caracteres), así que los títulos de blog deben tener ≤45 para quedar en ≤60. Cambiados: `beneficios-tributarios-ambientales-colombia-paso-a-paso` → "Beneficios tributarios ambientales Colombia"; `como-acceder-beneficios-tributarios-idi-colombia-pasos-practicos` → "Beneficios tributarios I+D+i en Colombia"; el de Monte Carlo quedó en "Monte Carlo con IA: lecciones de 11 proyectos". Los slugs no cambian.
- **URL de Sobre mí renombrada (2026-10-11):** `/sobre` → `/sobre-augusto-ruiz` (auditoría Ubersuggest, 'Keywords check'). Redirect 301 en `next.config.mjs`; actualizados Navbar, Footer, blog, canonical, sitemap (`lib/routes.ts`) y `llms*.txt`. `/servicios/evaluacion-financiera-innovacion` y `/blog/que-es-un-beneficio-tributario-colombia` también marcaban el aviso pero se dejaron igual por estar indexadas.

- [x] 3 posts redactados (2026-10-20) desde el reporte de posiciones: `curso-de-inteligencia-artificial-como-elegir-uno-para-su-empresa` (1.000/mes), `stage-gate-que-es-y-como-implementarlo` (110) y `certificacion-upme-beneficios-tributarios-ley-1715` (70, absorbe parte de #14/#18 del plan). Las 3 keywords de mayor volumen del reporte son TIR (2.900), curso de IA (1.000) y análisis de sensibilidad (390); TIR y sensibilidad ya estaban redactados. **Pendiente:** revisión de Augusto (sobre todo el procedimiento y la resolución vigente de la UPME), portadas y subir los 8 posts sin commit. Lista ordenada por tráfico en `docs/ARTICULOS-PENDIENTES.docx`.

- [x] Rediseño de "Qué incluye" y comparativa en `ServicioDetalle` (2026-11-03): `incluye` pasó a `{titulo, desc}[]` con `incluyeIntro`/`incluyeDestacado` (reemplazan `incluyeNota`); la tabla de `comparativa` es ahora una cuadrícula de 2 columnas con `etiquetas` y `pasos` opcionales. Textos de las 3 páginas acortados; JSON-LD sin cambios.
- [x] Reordenamiento de `ServicioDetalle` (2026-11-03): "Qué incluye" y "Cómo funciona" se unificaron en "Qué incluye y cómo funciona" (props `pasos`, `pasosIntro`, `destacado`; se eliminaron `incluye`, `incluyeNota`, `metodologia`), movida antes de "El problema", que ahora lleva `problemaCta` con WhatsApp. `seccionExtra` rediseñada como tarjeta; comparativa con `pasosTitulo`, `cta` y sin `nota`/`enlace`. JSON-LD y `lib/routes.ts` sin cambios.
- [x] "Artículos relacionados" de las páginas de servicio limitado a 3 (2026-11-03), en `ServicioDetalle` (`.slice(0, 3)` tras filtrar los slugs que existen).

- [x] **8 posts publicados (2026-11-16):** los redactados en octubre (`indicadores-financieros-...`, `desafios-adopcion-ia-...`, `tasa-interna-de-retorno-tir-...`, `analisis-de-sensibilidad-...`, `simulacion-monte-carlo-que-es-...`, `curso-de-inteligencia-artificial-...`, `stage-gate-...`, `certificacion-upme-...`) se subieron juntos; el blog pasó de 13 a 21 artículos. Se fijó `date: 2026-11-16` en todos (la fecha real de publicación; antes decían 2026-10-07 / 2026-10-20 y el sitemap los habría dado como antiguos). Se agregó un segundo bloque `:::servicio` a los 5 que tenían solo uno, antes de "Preguntas frecuentes" (o "Errores frecuentes" en el de Monte Carlo), según `content/COMO-PUBLICAR.md`. Motivo: el tráfico orgánico venía en picos (pico del 12-22 oct tras publicar contenido, luego 1-2 clics/día con impresiones estables), así que conviene mantener cadencia de contenido nuevo. `docs/PLAN-CONTENIDO-BLOG.md` actualizado (las 8 filas están en "Publicados").
- [x] **Fixes SEO aplicados (2026-11-16, `/claude-seo-ai:fix`):** (1) `lib/routes.ts`: `lastModified` de home, `/servicios`, las 3 páginas de servicio y `/docencia` a 2026-11-03 (rediseño visible) y de `/blog` a 2026-11-16; `/prime-10` y `/sobre-augusto-ruiz` se dejaron quietas (solo cambiaron fotos). (2) `public/llms.txt`: añadidos los 8 posts nuevos a la sección de blog. (3) **Feed RSS** nuevo en `app/blog/feed.xml/route.ts` (estático, generado desde `allPosts`), enlazado con `alternates.types` en `app/blog/page.tsx`. Pendiente: `hreflang` no se aplicó (sitio de un solo idioma/país; solo tiene sentido con versiones por país). Respaldo previo en `~/.claude/plugins/data/claude-seo-ai-claude-seo-ai/backups/`.
- [x] **Portadas de los 8 posts (2026-11-16):** reutilizan fotos que ya existen en `public/blog/` (con su `imageAlt`), no son imágenes propias: TIR→`que-es-un-beneficio-tributario-colombia`, indicadores→`credito-fiscal-idi-amortizacion-colombia`, sensibilidad→`gestion-de-la-innovacion-...`, Monte Carlo explicativo→`monte-carlo-ia-generativa-...`, Stage-Gate→`metodologias-de-innovacion-empresas`, UPME→`beneficios-tributarios-ambientales-...`, curso IA→`como-estructurar-proyecto-idi-...`, desafíos IA→`asesoria-proyectos-innovacion-...`. Quedan pendientes las portadas únicas de `docs/PROMPTS-PORTADAS-POSTS-NUEVOS.md`.
