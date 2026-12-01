import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CalendarDays } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { Button, Eyebrow } from "@/components/ui";
import { formatPostDate, getPublishedPosts } from "@/lib/blog";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "./blog.module.css";

export function generateMetadata() {
  const metadata = pageMetadata("Blog: webs y herramientas para tu negocio", "Ideas prácticas sobre webs, ventas online y organización del trabajo para pequeños negocios. Explicaciones claras para tomar mejores decisiones.", "/blog", "/images/blog-social.png");
  return { ...metadata, ...(getPublishedPosts().length === 0 ? { robots: { index: false, follow: true } } : {}) };
}

export default function BlogPage() {
  const posts = getPublishedPosts();
  const schema = {
    "@context": "https://schema.org", "@type": "Blog", name: `Blog de ${site.name}`,
    description: "Webs, ventas online y organización del trabajo para pequeños negocios.",
    url: `${site.url}/blog`, inLanguage: "es-PE", publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
    <HeroSection variant="work" tone="blue"><div className={`wrap page-enter ${styles.intro}`}><Eyebrow>BLOG / IDEAS PARA TU NEGOCIO</Eyebrow><h1>Respuestas claras.<br/><span className="text-blue">Mejores decisiones.</span></h1><p>Sobre tu web, tus ventas y el trabajo diario de tu equipo. Explicaciones prácticas para entender qué necesita tu negocio y por dónde empezar.</p><div className={styles.topics} aria-label="Temas del blog"><span>Webs para negocios</span><span>Ventas y pedidos</span><span>Organización del trabajo</span></div></div></HeroSection>
    <section className={`wrap section ${styles.collection}`} aria-labelledby="articles-title">
      <div className={styles.collectionHeading}><Eyebrow>PARA LEER CON CALMA</Eyebrow><h2 id="articles-title">{posts.length ? "Últimos artículos" : "Los primeros artículos están en camino."}</h2></div>
      {posts.length ? <div className={styles.grid}>{posts.map(post => <article key={post.slug} className={styles.card} data-reveal><Link href={`/blog/${post.slug}`} className={styles.cover}><Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"/></Link><div className={styles.cardMeta}><span>{post.category}</span><time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time></div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p><Link className={styles.readMore} href={`/blog/${post.slug}`}>Leer artículo <ArrowUpRight size={18}/></Link></article>)}</div>
        : <div className={styles.empty}><div className={styles.emptyIcon} aria-hidden="true"><BookOpen size={44}/></div><div><p>Pronto encontrarás aquí contenido para elegir tu web, presentar tu oferta y simplificar las tareas de tu negocio.</p><p>Si tienes una necesidad concreta, podemos empezar por ella.</p><Button href="/contacto">Cuéntanos qué necesitas</Button></div></div>}
    </section>
    <section className={`wrap ${styles.help}`}><CalendarDays size={27} aria-hidden="true"/><div><h2>Tu negocio tiene su propio ritmo.</h2><p>Empieza por la necesidad que más tiempo te quita o que dificulta atender a tus clientes.</p></div><Link href="/servicios" className="text-link">Ver soluciones <ArrowUpRight size={19}/></Link></section>
  </>;
}
