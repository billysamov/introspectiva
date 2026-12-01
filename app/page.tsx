import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";
import { Button, ContactCta, Eyebrow, ProjectCard, TextLink } from "@/components/ui";
import { services, projects, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/hero-section";
import styles from "./home.module.css";

export const metadata = pageMetadata("Diseño web y sistemas para tu negocio", site.description, "/");
const benefits: Record<string, { title: string; description: string }> = {
  "diseno-web": { title: "Que entiendan lo que vendes.", description: "Una web que explique tus servicios, responda dudas y facilite que te contacten." },
  ecommerce: { title: "Que tus pedidos estén en orden.", description: "Un catálogo o tienda para mostrar productos y seguir las consultas y compras." },
  "sistemas-a-medida": { title: "Menos tareas repetidas.", description: "Un sistema para organizar clientes, solicitudes y pendientes, con responsables claros." },
  "identidad-digital": { title: "Que tu negocio se reconozca.", description: "Una imagen coherente en tu web y redes para presentar tu oferta con claridad." },
};
export default function Home() {
  return <>
    <HeroSection variant="home"><div className="home-hero wrap">
      <div className="hero-meta page-enter"><span><i className="status-dot"/>WEBS Y SISTEMAS PARA PEQUEÑOS NEGOCIOS</span><span>LIMA, PERÚ · ATENCIÓN REMOTA</span></div>
      <div className="hero-grid"><div className="hero-copy">
        <h1><span className="hero-line"><span>Más consultas.</span></span><span className="hero-line"><span>Menos tareas</span></span><span className="hero-line"><span className="text-blue">repetidas.</span></span></h1>
        <div className={`hero-description page-enter ${styles.description}`}><span className="hero-cross" aria-hidden="true">✳</span><p>Una web que explique lo que vendes y facilite el contacto. Un sistema que ordene tus pedidos, clientes y tareas.</p></div>
        <div className="hero-actions page-enter"><Button href="/contacto">Cuéntanos qué necesitas</Button><Link href="#soluciones" className="quiet-link">Ver soluciones <ArrowUpRight size={16}/></Link></div>
      </div><div className="hero-art"><Image src="/images/hero-sculpture.png" alt="Composición azul de Introspectiva Studio" fill priority sizes="(max-width: 700px) 100vw, 55vw"/><div className="art-topline"><span>DE LA CONSULTA AL PEDIDO</span><span>WEBS + SISTEMAS</span></div><div className="art-caption"><span>TU OFERTA, CLARA.<br/>TU TRABAJO, ORDENADO.</span><span className="art-orbit" aria-hidden="true">↗</span></div></div></div>
      <div className="hero-bottom"><span>QUE TE ENTIENDAN. QUE TE CONTACTEN. QUE TU EQUIPO AVANCE.</span><a href="#soluciones" aria-label="Ver soluciones para tu negocio">ENCUENTRA TU SOLUCIÓN <ArrowDown size={15}/></a></div>
    </div></HeroSection>
    <div className="marquee" aria-label="Oferta clara, consultas fáciles, pedidos en orden y menos tareas repetidas"><div className="marquee-track" aria-hidden="true">{[0,1].map(k => <div className="marquee-group" key={k}><span>TU OFERTA, CLARA</span><Asterisk/><span>CONSULTAS MÁS FÁCILES</span><Asterisk/><span>PEDIDOS EN ORDEN</span><Asterisk/><span>MENOS TAREAS REPETIDAS</span><Asterisk/></div>)}</div></div>
    <section className="services-preview section" id="soluciones"><div className="wrap"><div className="section-heading" data-reveal><div><Eyebrow number="01">PARTE DE LO QUE TE CUESTA HOY</Eyebrow><h2>¿Qué necesita<br/>mejorar tu negocio?</h2></div><TextLink href="/servicios">Ver todas las soluciones</TextLink></div><div className="service-rows">{services.map(s => {
      const benefit = benefits[s.slug] ?? { title: s.name, description: s.short };
      return <Link className={`service-row ${styles.solution}`} href={`/servicios/${s.slug}`} key={s.slug} data-reveal><span className="service-number">{s.number}</span><h3>{benefit.title}</h3><p>{benefit.description}</p><span className="row-arrow"><ArrowUpRight/></span></Link>;
    })}</div></div></section>
    <section className="selected-work wrap section" id="seleccion"><div className="section-heading" data-reveal><div><Eyebrow number="02">EJEMPLOS DE TRABAJO</Eyebrow><h2>Una oferta más clara.<br/><span className="muted">Un siguiente paso visible.</span></h2></div><div className="section-aside"><p>Servicios, productos y formas de contacto organizados para que cada cliente encuentre lo que busca.</p><TextLink href="/proyectos">Ver ejemplos de webs</TextLink></div></div><div className="project-grid">{projects.slice(0,2).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></section>
    <section className="studio-preview wrap section"><div className="studio-graphic" aria-hidden="true" data-reveal><span>i.</span><div className="studio-graphic-bottom"><span>TU OFERTA, CLARA.<br/>TU TRABAJO, ORDENADO.</span><Asterisk size={44}/></div></div><div className={`studio-preview-copy ${styles.process}`} data-reveal><Eyebrow number="03">ASÍ EMPEZAMOS A RESOLVERLO</Eyebrow><h2>Primero, el problema.<br/>Después, la solución.</h2><p>Cuando tus pedidos, cotizaciones y tareas están repartidos entre mensajes y archivos, cuesta saber qué falta. Partimos de ese trabajo diario para definir contigo qué conviene ordenar.</p><p>Recibes una propuesta con las páginas, funciones y pasos de entrega claros. Revisas lo que se va construyendo y acuerdas cómo usarlo con tu equipo.</p><Button href="/contacto" secondary>Quiero resolver una necesidad</Button></div></section>
    <ContactCta businessFocused/>
  </>;
}
