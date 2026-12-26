import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { services, projects } from "@/lib/content";
import { ProjectPreview } from "@/components/project-media";
import { servicePresentation } from "@/lib/service-presentation";
import { Eyebrow, Faq, ContactCta, TextLink } from "@/components/ui";
import { getServiceWhatsAppUrl } from "@/lib/contact-channels";
import { ServiceDemo } from "@/components/service-demo";
import { ServiceProcess } from "@/components/service-process";
import { pageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/hero-section";
import type { HeroVariant } from "@/components/hero-backdrop";
import { getServiceDetailStructuredData, serializeJsonLd } from "@/lib/structured-data";
import styles from "../services.module.css";

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();
  return pageMetadata(service.name, service.description, `/servicios/${slug}`);
}
export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();
  const presentation = servicePresentation[slug];
  const heroVariants: Record<string, HeroVariant> = { "diseno-web": "web", ecommerce: "shop", "sistemas-a-medida": "systems", "identidad-digital": "identity" };
  const schema = serializeJsonLd(getServiceDetailStructuredData(service));
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    <HeroSection variant={heroVariants[slug]}><div className={`wrap ${styles.detailHero}`}>
      <Link className="back-link" href="/servicios"><ArrowLeft size={16}/> Todos los servicios</Link>
      <div className={styles.heroGrid}>
        <div className="page-enter">
          <Eyebrow number={service.number}>{service.name}</Eyebrow>
          <h1>{service.headline}</h1>
          <p className={styles.heroDescription}>{service.detail}</p>
          <div className={styles.heroActions}>
            <a className="button" href={getServiceWhatsAppUrl(service.name)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${service.name} por WhatsApp (se abre en otra pestaña)`}>Hablemos por WhatsApp <ArrowUpRight size={18}/></a>
            <a href="#proceso" className={styles.processLink}>Así trabajamos <ArrowDown size={15}/></a>
          </div>
        </div>
        <div className={styles.heroDemo}><ServiceDemo key={slug} slug={slug}/></div>
      </div>
      <div className={styles.heroFoot}><span>{service.short}</span><span>ESTRATEGIA → DISEÑO → DESARROLLO</span></div>
    </div></HeroSection>
    <section className={`wrap section ${styles.capabilities}`}>
      <div className={styles.capabilityIntro} data-reveal><Eyebrow number="01">LO QUE CAMBIA PARA TU NEGOCIO</Eyebrow><h2>{presentation.focus}</h2></div>
      <div className={styles.capabilityGrid}>{presentation.capabilities.map((item, i) => <article key={item.title} data-reveal><span>0{i + 1}<ArrowUpRight size={18}/></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="service-deliverables">
      <div className="wrap deliverables-grid">
        <div data-reveal><Eyebrow number="02">DEL CONCEPTO A LA ENTREGA</Eyebrow><h2>Lo que construimos<br/>contigo.</h2><p>{service.outcome}</p><div className="tags">{service.tags.map(t => <span key={t}>{t}</span>)}</div></div>
        <div className="deliverables-list">{service.includes.map((item,i) => <div key={item} data-reveal><span>0{i+1}</span><p>{item}</p><Check size={20}/></div>)}</div>
      </div>
    </section>
    <ServiceProcess key={slug} slug={slug}/>
    <section className={`wrap ${styles.referenceSection}`}>
      {slug === "sistemas-a-medida" ? <ServiceDemo slug={slug} compact/> : slug !== "identidad-digital" ? <Link href={presentation.referenceHref} aria-label={`Explorar proyecto ${slug === "ecommerce" ? "D Gali Home" : "SIIS Ingeniería"}`}><ProjectPreview project={projects.find(p => p.slug === (slug === "ecommerce" ? "d-gali-home" : "siis-ingenieria"))!}/></Link> : <div className={`${styles.referenceVisual} ${styles.brandReference}`}>
        <span>DEL ESTUDIO / {slug === "identidad-digital" ? "NUESTRA IDENTIDAD" : "REFERENCIA PUBLICADA"}</span>
        <div className={styles.referenceImage}>{presentation.image && <Image src={presentation.image} fill unoptimized={slug !== "identidad-digital"} sizes="(max-width: 700px) 85vw, 45vw" alt={presentation.imageAlt}/>}</div>
        <small>{slug === "identidad-digital" ? "Introspectiva Studio" : slug === "ecommerce" ? "D Gali Home · eCommerce" : "SIIS Ingeniería · Catálogo B2B"}</small>
      </div>}
      <div data-reveal><Eyebrow number="04">IDEAS QUE TOMAN FORMA</Eyebrow><h2>{presentation.referenceTitle}</h2><p>{presentation.referenceText}</p>{slug === "sistemas-a-medida" ? <a className="text-link" href={getServiceWhatsAppUrl(service.name)} target="_blank" rel="noopener noreferrer">Consultar mi proceso por WhatsApp <ArrowRight size={18}/></a> : <TextLink href={presentation.referenceHref}>{presentation.referenceCta}</TextLink>}</div>
    </section>
    <section className={`wrap ${styles.audience}`} data-reveal><Eyebrow>¿ES PARA TI?</Eyebrow><p>{service.audience}</p><span>Partimos de lo que necesitas. El alcance, la inversión y los tiempos se definen contigo antes de comenzar.</span></section>
    <section className="wrap section faq-section"><div><Eyebrow>HABLEMOS CON CLARIDAD</Eyebrow><h2>Quizá te estás<br/>preguntando…</h2></div><Faq items={service.faq}/></section>
    <div className="wrap other-services"><h3>También podemos ayudarte con</h3>{services.filter(v=>v.slug!==slug).map(v=><Link key={v.slug} href={`/servicios/${v.slug}`}>{v.name}<ArrowUpRight size={18}/></Link>)}</div>
    <ContactCta businessFocused whatsappService={service.name}/>
  </>;
}
