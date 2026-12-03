import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";
import { Button, ContactCta, Eyebrow, TextLink } from "@/components/ui";
import { BrandMark } from "@/components/brand";
import { projects, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/hero-section";
import { ProblemBreak } from "@/components/problem-break";
import styles from "./home.module.css";

export const metadata = pageMetadata("Diseño web y sistemas para tu negocio", site.description, "/");
export default function Home() {
  return <>
    <HeroSection variant="home"><div className="home-hero wrap">
      <div className="hero-grid"><div className="hero-copy">
        <h1><span className="hero-line"><span>Más consultas.</span></span><span className="hero-line"><span>Menos tareas</span></span><span className="hero-line"><span className="text-blue">repetidas.</span></span></h1>
        <div className={`hero-description page-enter ${styles.description}`}><span className="hero-cross" aria-hidden="true">✳</span><p>Una web para que más personas conozcan tu negocio, entiendan lo que vendes y puedan comprarte. Un sistema para organizar pedidos, clientes y tareas.</p></div>
        <div className="hero-actions page-enter"><Button href="/contacto">Cuéntanos qué necesitas</Button><Link href="#soluciones" className="quiet-link">Ver soluciones <ArrowUpRight size={16}/></Link></div>
      </div><div className="hero-art"><Image src="/images/hero-sculpture.png" alt="Composición azul de Introspectiva Studio" fill priority sizes="(max-width: 700px) 100vw, 55vw"/></div></div>
      <div className={`hero-bottom ${styles.heroBottom}`}><a href="#soluciones" aria-label="Ver soluciones para tu negocio">ENCUENTRA TU SOLUCIÓN <ArrowDown size={15}/></a></div>
    </div></HeroSection>
    <div className="marquee" aria-label="Más visibilidad, más oportunidades de venta, pedidos organizados, seguimiento de cada solicitud, procesos más simples y menos tiempo en tareas repetidas"><div className="marquee-track" aria-hidden="true">{[0,1].map(k => <div className="marquee-group" key={k}>{["MÁS VISIBILIDAD", "MÁS OPORTUNIDADES DE VENTA", "PEDIDOS ORGANIZADOS", "SEGUIMIENTO DE CADA SOLICITUD", "PROCESOS MÁS SIMPLES", "MENOS TIEMPO EN TAREAS REPETIDAS"].map(text=><span className={styles.marqueeItem} key={text}><span>{text}</span><Asterisk/></span>)}</div>)}</div></div>
    <ProblemBreak/>
    <section className="selected-work wrap section" id="seleccion"><div className="section-heading" data-reveal><div><Eyebrow number="02">NUESTROS CLIENTES</Eyebrow><h2>Una oferta más clara.<br/><span className="muted">Un siguiente paso visible.</span></h2></div><div className="section-aside"><p>Servicios, productos y formas de contacto organizados para que cada cliente encuentre lo que busca.</p><TextLink href="/proyectos">Ver todos los proyectos</TextLink></div></div><div className={styles.clientGrid} aria-label="Marcas y proyectos del estudio">{projects.map(project=><Link href={`/proyectos/${project.slug}`} key={project.slug} className={styles.clientCell} aria-label={`Ver proyecto ${project.name}`}><div className={styles.clientLogo}>{project.logo ? <Image src={project.logo} alt={`Logo de ${project.name}`} fill sizes="(max-width: 600px) 40vw, (max-width: 1000px) 25vw, 240px"/> : <span className={styles.studioLogo}><BrandMark/><span>introspectiva<small>STUDIO</small></span></span>}</div>{project.slug === "introspectiva-studio" && <span className={styles.ownProject}>Proyecto propio</span>}</Link>)}</div></section>
    <section className="studio-preview wrap section"><div className="studio-graphic" aria-hidden="true" data-reveal><span>i.</span><div className="studio-graphic-bottom"><Asterisk size={44}/></div></div><div className={`studio-preview-copy ${styles.process}`} data-reveal><Eyebrow number="03">ASÍ EMPEZAMOS A RESOLVERLO</Eyebrow><h2>Primero, el problema.<br/>Después, la solución.</h2><p>Cuando tus pedidos, cotizaciones y tareas están repartidos entre mensajes y archivos, cuesta saber qué falta. Partimos de ese trabajo diario para definir contigo qué conviene ordenar.</p><p>Recibes una propuesta con las páginas, funciones y pasos de entrega claros. Revisas lo que se va construyendo y acuerdas cómo usarlo con tu equipo.</p><Button href="/contacto" secondary>Quiero resolver una necesidad</Button></div></section>
    <ContactCta businessFocused/>
  </>;
}
