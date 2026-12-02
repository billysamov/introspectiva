# Imágenes de proyectos

Las tarjetas muestran la captura completa con `object-fit: contain`. Los detalles usan sus dimensiones originales y altura automática. Las capturas verticales se presentan como vistas móviles; no se estiran dentro de un marco de escritorio. Cada figura permite abrir el archivo original en otra pestaña.

Los logos se guardan localmente en `public/images/project-logos/` para evitar depender de servidores externos al mostrar el portafolio. No se recolorean. Fuentes consultadas el 2 de diciembre de 2026:

- Servitotales: https://www.servitotales.com/images/brand/logo.svg (marca completa enlazada por los datos estructurados de su web).
- Florentin: https://proyecto-florentin.vercel.app/logo.png (logo utilizado en la cabecera).
- D Gali Home: archivo `logo_dgali-2-1300x511.png` adjunto por el usuario, guardado como `d-gali-home-logo.png`.
- SIIS Ingeniería: archivo `siis-logo-new.png` adjunto por el usuario, guardado como `siis-ingenieria-logo.png`.

Introspectiva utiliza el símbolo vectorial existente del componente `BrandMark`, junto al nombre del estudio.

Para sustituir una captura, actualizar también sus dimensiones en `lib/content.ts`. Mantener su proporción original. Se sirve el archivo original mediante `unoptimized` para evitar una segunda compresión del texto de las interfaces.

## Vistas de escritorio y móvil

Los cinco proyectos tienen capturas nuevas, tomadas el 2 de diciembre de 2026 mediante el navegador. Los nombres terminan en `-desktop-20261202.jpg` y `-mobile-20261202.jpg`. No incluyen la interfaz del navegador ni se han reconstruido con IA. El diseño móvil de SIIS muestra un logo distinto al de su cabecera de escritorio; las capturas reflejan la web tal como se publica.

Las tarjetas muestran ambas vistas simultáneamente. El detalle usa `ProjectViews` con dos botones accesibles, Escritorio y Móvil, y conserva el enlace al archivo completo de la vista elegida. Las referencias de Servicios utilizan las mismas capturas actuales. Las capturas anteriores se han retirado de `public/images/`.

| Proyecto | Escritorio | Móvil | Fuente |
| --- | --- | --- | --- |
| Servitotales | 1905 × 1191 | 585 × 1073 | https://www.servitotales.com/ |
| Florentin | 1910 × 1194 | 590 × 1082 | https://proyecto-florentin.vercel.app/ |
| D Gali Home | 1905 × 1191 | 585 × 1073 | https://dgalihome.com.pe/ |
| SIIS Ingeniería | 1905 × 1191 | 585 × 1073 | https://siis.com.pe/ |
| Introspectiva Studio | 1905 × 1191 | 585 × 1073 | Portada actual de este repositorio, vista local |

## Revisión de capturas anteriores

- D Gali y SIIS: las imágenes antiguas de 720 × 1600 incluían la interfaz del teléfono y se reutilizaban en Servicios. Se sustituyeron por las capturas limpias actuales.
- INTROEXP: la imagen de 475 × 736 se ampliaba dentro de una referencia visual y perdía definición. No hay una URL pública verificada del sistema que permita recapturarlo. Se retiró esa imagen y se utiliza una demostración de flujo hecha con componentes, etiquetada como ilustrativa.
- Servitotales y Florentin: renovadas las cuatro capturas de 1440 × 900 y añadida una vista móvil real a cada proyecto.
- Primeras capturas de D Gali y SIIS: sustituidas las de 1425 × 928 y 375 × 812 por las nuevas. Las móviles anteriores podían ampliarse a 440 px, por encima de su ancho original.
- Q&S Telecom: retirada la captura antigua que no se utilizaba en el portafolio actual.

La revisión se basa en la inspección visual, las dimensiones y el uso real de cada archivo. No se aplica un umbral automático de desenfoque: una imagen con fondos suaves puede ser correcta y el texto de una captura pequeña puede perder detalle solo por su escala.
