import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ContactExperience } from "@/components/contact-experience";
import { PageIntro, Eyebrow } from "@/components/ui";
import { CONTACT_SERVICES } from "@/lib/contact";
import type { ContactService } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact-channels";

export const metadata = pageMetadata("Hablemos de tu proyecto", "Cuéntanos tu idea. Diseñamos contigo el siguiente paso: una web, una tienda online, un sistema o una nueva experiencia digital.", "/contacto");

export default async function Contact({ searchParams }: { searchParams: Promise<{ servicio?: string | string[]; modo?: string | string[] }> }) {
  const query = await searchParams;
  const requested = typeof query.servicio === "string" ? query.servicio : "";
  const initialService = CONTACT_SERVICES.includes(requested as ContactService) ? requested as ContactService : "";

  return <>
    <PageIntro variant="contact" eyebrow="HABLEMOS DE TU NEGOCIO" title="Cuéntanos qué necesitas" accent="resolver." description="Unas preguntas para entender tu negocio y orientar una propuesta. Si prefieres empezar con un mensaje, elige la consulta rápida."/>
    <section className="contact-layout wrap section">
      <aside className="contact-details" data-reveal>
        <Eyebrow>DE TU IDEA A LO POSIBLE</Eyebrow>
        <h2>Primero,<br/>te escuchamos.</h2>
        <p>No necesitas saber de tecnología. Cuéntanos qué haces, qué te complica y qué te gustaría mejorar.</p>
        <div className="contact-info"><span>01 / ENTENDEMOS</span><p>Revisamos tu idea y aclaramos lo que necesitas.</p></div>
        <div className="contact-info"><span>02 / PROPONEMOS</span><p>Definimos una dirección, un alcance y una inversión.</p></div>
        <div className="contact-info"><span>03 / CONSTRUIMOS</span><p>Le damos forma con un proceso claro y cercano.</p></div>
        <div className="contact-direct"><MessageCircle size={26} strokeWidth={1.5} aria-hidden="true"/><h3>¿Prefieres escribirnos?</h3><p>Continúa la conversación en nuestro WhatsApp.</p><a className="text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">+51 922 394 336 <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only">Abrir WhatsApp en otra pestaña</span></a></div>
      </aside>
      <ContactExperience key={`${initialService}-${query.modo}`} initialService={initialService} initialMode={query.modo === "quick" ? "quick" : "brief"} whatsappUrl={whatsappUrl}/>
    </section>
  </>;
}
