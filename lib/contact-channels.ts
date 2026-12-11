// Public WhatsApp linked by introspectiva.digital, verified on 2026-10-23.
export const whatsappUrl = "https://wa.me/51922394336?text=Hola%2C%20quiero%20conversar%20sobre%20un%20proyecto%20digital.";

export function getServiceWhatsAppUrl(serviceName: string) {
  const url = new URL(whatsappUrl);
  url.searchParams.set("text", `Hola, quiero conversar sobre ${serviceName.toLowerCase()} para mi negocio.`);
  return url.toString();
}
