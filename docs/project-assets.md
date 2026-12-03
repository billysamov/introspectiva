# Videos y marcas de proyectos

Los cinco proyectos usan recorridos reales en video, con tomas independientes en escritorio (1280 × 800) y móvil (390 × 844). Cada recorrido muestra el inicio y un desplazamiento por aproximadamente tres pantallas, con regreso suave al principio para reproducirse en bucle. Duración: aproximadamente 19 a 22 segundos, sin audio.

Los videos se sirven en WebM VP9 con MP4 H.264 como alternativa. Se guardan en `public/videos/projects/`, junto a un JPG del primer fotograma utilizado como poster durante la carga. Compresión MP4: CRF 23, 25 fps, yuv420p y faststart. WebM: VP9, CRF 34 y sin pista de audio. Las imágenes anteriores se conservan para metadatos de redes sociales; ya no son el contenido de las tarjetas ni del visor de proyectos.

## Fuentes

Grabaciones realizadas el 3 de diciembre de 2026:

| Proyecto | Prefijo de archivos | Fuente |
| --- | --- | --- |
| Servitotales | servitotales | https://www.servitotales.com/ |
| Florentin | florentin | https://proyecto-florentin.vercel.app/ |
| D Gali Home | d-gali-home | https://dgalihome.com.pe/ |
| SIIS Ingeniería | siis-ingenieria | https://siis.com.pe/ |
| Introspectiva Studio | introspectiva-studio | Portada actual de este repositorio, vista local |

Cada prefijo tiene los sufijos `-desktop.mp4`, `-mobile.mp4`, sus versiones WebM y sus respectivos posters JPG. En Florentin se cierra la bienvenida mediante el botón Comenzar antes de grabar.

## Presentación y reproducción

- Las tarjetas de Proyectos y las referencias de Servicios muestran los dos videos conservando su proporción mediante object-fit: contain. Los logos permanecen separados y sin recolorear.
- En las tarjetas los dos videos se activan al pasar el cursor por el proyecto o enfocarlo con el teclado, y se pausan al salir. En pantallas táctiles la tarjeta mantiene su poster y el toque abre el proyecto.
- Dentro del proyecto la vista seleccionada se reproduce automáticamente al entrar en pantalla, sin necesidad de pasar el cursor. No se muestran controles nativos, línea de tiempo ni botón flotante de imagen en imagen. Se puede alternar entre Escritorio y Móvil y abrir el WebM original.
- ProjectVideo asigna la fuente al acercarse a la pantalla, reproduce solo los videos visibles y pausa al cambiar de pestaña o activar la pausa general del sitio.
- Se respetan el movimiento reducido y el ahorro de datos: no hay reproducción automática en esos casos. El enlace al archivo permite abrir el video en el reproductor del navegador.
- Las barras de desplazamiento se ocultan mediante CSS solo en el navegador de grabación. La web continúa desplazándose normalmente y no se recorta su contenido para esconderlas. La barra de este sitio sigue funcionando.

## Renovar grabaciones

Ejecutar `node scripts/record-projects.mjs` con Playwright y FFmpeg instalados. Se pueden indicar los slugs a renovar: `node scripts/record-projects.mjs florentin`. Estas herramientas no son dependencias de producción.

Variables opcionales: PLAYWRIGHT_MODULE (ruta absoluta del módulo instalado), FFMPEG_PATH (ejecutable), CHROMIUM_PATH y LOCAL_URL. Las tomas originales, fotogramas de revisión y manifiesto se guardan en tmp/project-recordings/, fuera de Git. lib/content.ts define las fuentes, posters y dimensiones.

## Logos

Se sirven desde public/images/project-logos/, sin recolorearlos:

- Servitotales: marca completa de https://www.servitotales.com/images/brand/logo.svg.
- Florentin: logo de cabecera de https://proyecto-florentin.vercel.app/logo.png.
- D Gali Home y SIIS Ingeniería: PNG adjuntos por el usuario, conservando colores y transparencia.
- Introspectiva: símbolo vectorial BrandMark y nombre del estudio.
