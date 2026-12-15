# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes freelance en Colombia: emprendedores, pymes y marcas que buscan a una persona para hacer una app móvil, un sitio web o llevar sus redes sociales. Llegan desde un enlace (WhatsApp, Instagram, una recomendación o un sitio que Zannián hizo), casi siempre desde el móvil, y quieren saber rápido qué hace, si ya lo ha hecho para otros y cómo pedirle una cotización.

Empleadores y reclutadores también pueden visitar la web, pero no son el público principal.

## Product Purpose

Portafolio personal de Zannián Mantilla Celis (Zannián MC), desarrollador de software freelance y community manager en Santander, Colombia. Muestra sus servicios, su stack, sus proyectos propios, los sitios en producción que hizo para clientes y las marcas cuyas redes gestiona.

Éxito: que el visitante escriba por WhatsApp para pedir una cotización. El enlace abre WhatsApp con un mensaje ya escrito y, desde la página de servicios o contacto, con el servicio ya elegido. El formulario de contacto es la vía secundaria.

## Positioning

Una sola persona que cubre a la vez el desarrollo (apps con Flutter/FlutterFlow y Firebase, sitios a medida y WordPress), la gestión de redes de marcas reales y el análisis de datos y soporte TI. Lo respaldan sitios en producción para empresas de Santander y cifras reales de los perfiles de Instagram que gestiona.

## Operating Context

- Visitas mayoritariamente desde el móvil, llegando por enlaces compartidos.
- El contacto real pasa por WhatsApp; el formulario envía a `VITE_FORM_ENDPOINT` (Formspree u otro) y, sin él, abre el cliente de correo.
- Sitio estático: Vite + React + TypeScript + Tailwind CSS 4, con prerender de 8 páginas y despliegue en Vercel o Netlify (`vercel.json`, `netlify.toml`).
- Todo el texto vive en `src/data/content.ts` como pares `{ es, en }`.

## Capabilities and Constraints

- Bilingüe: español de Colombia por defecto, inglés como opción. El cambio de idioma usa las banderas de Colombia (ES) y Estados Unidos (EN).
- Páginas: inicio (resumen de todo), `/sobre-mi`, `/servicios`, `/stack`, `/proyectos`, `/trayectoria`, `/contacto`.
- Términos propios: "faceta" (Software, Sistemas, Redes, que se cambian con la guitarra del inicio), "área" (desarrollo de software, community manager, otros conocimientos).
- Pendiente:
  - `SITE_URL`, el dominio definitivo; sin él no hay enlace canónico ni imágenes absolutas para compartir.
  - La URL de LinkedIn.
  - Los enlaces de demo y repositorio de los proyectos.
  - El periodo de trabajo con cada marca de redes.

## Brand Commitments

Cualquier rediseño debe conservar:

- **Colores:** morado y fucsia como colores de marca, sobre tema oscuro, con ámbar en los detalles.
- **Personajes:** el avatar ilustrado de Zannián (con sus poses en `AVATAR/`), el logo del oso (`LOGO/`) y la gata mascota con sus interacciones.

No son compromisos y pueden cambiar en futuras revisiones:

- Las etiquetas numeradas sobre los títulos ("01 · Sobre mí").
- El texto con degradado del título del inicio.

Voz: español colombiano cercano y directo, con guiños propios del personaje ("¿Qué hay pa' hacer?", "El oso ya lo tiene entre sus patas").

## Evidence on Hand

- **Proyectos propios con capturas reales** (`public/assets/projects/`): ADSOLEARN, GYMROCK, MAXTRIAGE y MATEMAGE.
- **Sitios para clientes en producción:** Transporte Sol Caribe, SYSTEMRED GPS, Solusystem, Motel Cherry Hot y otros tres (lista en `content.ts`).
- **Redes gestionadas:** seis marcas, con seguidores y publicaciones de Instagram a noviembre de 2026 (`public/assets/social/`).
- **Trayectoria:** experiencia, formación (SENA, UTO), cursos e idiomas.
- **Faltan, no inventarlos:**
  - La foto real: `public/assets/foto.jpg` es un marcador. "Sobre mí" muestra el avatar hasta que `profile.photo.ready` sea `true`.
  - Testimonios de clientes.
  - Precios.
  - Métricas de resultados de los proyectos.

## Product Principles

1. Todo lleva a WhatsApp: cada página termina con una forma directa de pedir cotización, con el servicio ya elegido cuando se puede.
2. Mostrar trabajo real antes que describirlo: capturas, sitios en producción y cifras verificables; nada inventado.
3. Primero el móvil: la mayoría llega desde el teléfono, y ahí la web tiene que leerse y tocarse bien.
4. Una persona, varias áreas: presentar el desarrollo, las redes y los datos como un solo perfil, no como tres portafolios.

## Accessibility & Inclusion

Sin estándar formal comprometido; se siguen buenas prácticas: contraste legible, navegación con teclado y enlace para saltar al contenido, textos alternativos, controles de al menos 44 px en móvil y respeto a "reducir movimiento".
