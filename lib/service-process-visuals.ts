const visuals: Record<string, { caption: string; alt: string }[]> = {
  "diseno-web": [
    { caption: "Objetivos y prioridades", alt: "Panel de planificación que conecta el negocio, sus clientes y el objetivo de recibir consultas." },
    { caption: "Mapa de páginas y boceto", alt: "Mapa de Inicio, Servicios y Contacto conectado con un boceto de la estructura de una página." },
    { caption: "Diseño en escritorio y móvil", alt: "Propuesta visual de una web de servicios, con la misma identidad adaptada a ordenador y teléfono." },
    { caption: "De diseño a web funcional", alt: "Editor de desarrollo junto a una web construida y una comprobación del formulario de contacto." },
    { caption: "Publicación y revisión final", alt: "Web publicada con dominio conectado y revisión de enlaces, formulario y versión móvil." },
  ],
  ecommerce: [
    { caption: "Productos y condiciones de venta", alt: "Panel de productos que reúne catálogo, disponibilidad y condiciones de envío antes de crear la tienda." },
    { caption: "Catálogo y ficha de producto", alt: "Catálogo de productos por categoría junto a una ficha con imagen, precio y variantes." },
    { caption: "Del producto al pedido", alt: "Pantallas conectadas de producto, carrito y confirmación que representan el recorrido de compra." },
    { caption: "Pedidos conectados a la gestión", alt: "Un pedido conectado con los estados de pago, preparación y envío en un panel de gestión." },
    { caption: "Compra de prueba y apertura", alt: "Confirmación de un pedido de prueba y una lista de comprobaciones antes de abrir la tienda." },
  ],
  "sistemas-a-medida": [
    { caption: "Así funciona tu trabajo hoy", alt: "Información dispersa entre chat, archivos y hojas de cálculo conectada con un mapa del proceso de un pedido." },
    { caption: "Datos, roles y permisos", alt: "Clientes, pedidos y tareas relacionados en un modelo, con accesos diferenciados para administración y equipo." },
    { caption: "Un flujo para tu equipo", alt: "Prototipo de un tablero de pedidos con responsables y columnas de pendiente, en curso y terminado." },
    { caption: "Módulos y conexiones", alt: "Panel funcional de clientes y pedidos conectado con datos y controles de acceso." },
    { caption: "Sistema listo para el uso diario", alt: "Sistema en funcionamiento junto a una guía de uso y un equipo con accesos asignados." },
  ],
  "identidad-digital": [
    { caption: "Revisión de la marca actual", alt: "Aplicaciones de una marca reunidas para revisar diferencias de color, tipografía y presentación." },
    { caption: "Color, tipografía y dirección visual", alt: "Tablero de dirección de arte con paleta azul, muestras tipográficas y criterios de composición." },
    { caption: "La identidad en tus pantallas", alt: "Una misma identidad visual aplicada a una página web y a una pantalla móvil." },
    { caption: "Componentes que mantienen el estilo", alt: "Biblioteca de botones, campos, tarjetas y colores organizados en un sistema visual coherente." },
    { caption: "Guía y recursos de marca", alt: "Manual visual abierto con paleta, tipografía y aplicaciones junto a archivos de marca organizados." },
  ],
};

export function getProcessVisual(slug: string, step: number) {
  const service = Object.hasOwn(visuals, slug) ? slug : "diseno-web";
  return { src: `/images/process/${service}-${step + 1}.svg`, ...visuals[service][step] };
}
