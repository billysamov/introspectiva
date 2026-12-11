import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { formatPostDate, getPostBySlug, getPublishedPosts, readingMinutes } from "@/lib/blog";
import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "../blog.module.css";

export function generateStaticParams() {
  return getPublishedPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const metadata = pageMetadata(post.title, post.description, `/blog/${post.slug}`, post.image.src);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.publishedAt, ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}), authors: [post.author.name] } };
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const sections = post.content.flatMap((block, index) => block.type === "heading" ? [{ title: block.text, id: `seccion-${index}` }] : []);
  const related = getPublishedPosts().filter(item => item.slug !== slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
    description: post.description, url, mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [new URL(post.image.src, site.url).href], datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    author: { "@type": post.author.type, name: post.author.name, ...(post.author.url ? { url: post.author.url } : {}) },
    publisher: { "@type": "Organization", name: site.name, url: site.url }, inLanguage: "es-PE",
  };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
    { "@type": "ListItem", position: 3, name: post.title, item: url },
  ] };
  return <article className={`wrap ${styles.article}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs]).replace(/</g, "\\u003c") }}/>
    <Link href="/blog" className="back-link"><ArrowLeft size={17}/> Todos los artículos</Link>
    <header className={styles.articleHeader}><Eyebrow>{post.category}</Eyebrow><h1>{post.title}</h1><p className={styles.standfirst}>{post.description}</p><div className={styles.byline}><span>Por {post.author.name}</span><time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time><span>{readingMinutes(post)} min de lectura</span>{post.updatedAt && <span>Actualizado: <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time></span>}</div></header>
    <div className={styles.articleCover}><Image src={post.image.src} alt={post.image.alt} fill priority sizes="(max-width: 900px) 100vw, 1100px"/></div>
    <div className={styles.body}>
      <nav className={styles.toc} aria-label="Contenido del artículo"><p>EN ESTE ARTÍCULO</p><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol></nav>
      {post.content.map((block, index) => {
        switch (block.type) {
          case "heading": return <h2 id={`seccion-${index}`} key={index}>{block.text}</h2>;
          case "list": return <ul key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
          case "callout": return <aside className={styles.callout} key={index}>{block.text}</aside>;
          case "comparison": return <div className={styles.comparison} key={index} role="region" aria-label={block.caption} tabIndex={0}><p className={styles.tableHint}>Desliza la tabla para ver la comparación completa →</p><table><caption>{block.caption}</caption><thead><tr>{block.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
          default: return <p key={index}>{block.text}</p>;
        }
      })}
      {post.sources?.length ? <section className={styles.sources} aria-labelledby="fuentes"><h2 id="fuentes">Fuentes para ampliar</h2><p>Consultadas el 11 de diciembre de 2026. Los negocios de los ejemplos son ficticios.</p><ul>{post.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<span className="sr-only"> (se abre en otra pestaña)</span></a><span>{source.note}</span></li>)}</ul></section> : null}
    </div>
    <aside className={styles.articleCta}><h2>¿Quieres aplicar esto a tu negocio?</h2><p>Cuéntanos qué necesitas mejorar y definimos contigo el siguiente paso.</p><Button href="/contacto?modo=brief">Preparar mi brief</Button>{post.service && <Link className={styles.serviceLink} href={post.service.href}>{post.service.label} →</Link>}</aside>
    <section className={styles.related} aria-labelledby="related-title"><h2 id="related-title">Sigue explorando</h2><div>{related.map(item => <Link key={item.slug} href={`/blog/${item.slug}`}><span>{item.category}</span><h3>{item.title}</h3><span>Leer artículo →</span></Link>)}</div></section>
  </article>;
}
