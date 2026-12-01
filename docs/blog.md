# Publicación del blog

El blog está en `/blog`. El contenido editorial se incorporará cuando se entregue; la colección inicial está vacía.

Los artículos se definen en `lib/blog.ts`. Cada entrada necesita un slug único, título, descripción, categoría, estado, fecha ISO 8601 con zona horaria, autor real, portada con texto alternativo y bloques de contenido. Se admiten párrafos, subtítulos de segundo nivel y listas. No se interpreta HTML enviado en el contenido.

Usar `draft` mientras se revisa. Solo las entradas `published` cuya fecha ya llegó aparecen en la lista, la ruta individual y el sitemap. Las fechas se muestran en español de Perú con la zona horaria de Lima. Esta versión publica mediante cambios de contenido y despliegue; no incluye un panel editorial ni un programador de publicaciones.

Cada artículo incorpora título y descripción propios, canonical, Open Graph de tipo article, tarjeta de Twitter, fechas, autor, datos estructurados BlogPosting y breadcrumbs. La imagen y la autoría deben corresponder al contenido real. Añadir imágenes locales a `public/images/`.

Mientras no haya artículos publicados, `/blog` muestra un estado vacío, usa `noindex,follow` y no se añade al sitemap. Al añadir el primer artículo y desplegar, la página de blog se hace indexable y el sitemap incorpora el blog y sus artículos. Una URL inexistente o un borrador devuelve 404.

Verificar el título, la descripción, enlaces, texto alternativo y datos estructurados antes de publicar. La estructura técnica facilita el rastreo y la comprensión; los resultados de búsqueda también dependen del contenido y otros factores.

Referencias: https://developers.google.com/search/docs/essentials y https://developers.google.com/search/docs/appearance/structured-data/article
