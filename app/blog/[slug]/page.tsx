import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { formatPostDate, getPostBySlug, getPublishedPosts } from "@/lib/blog";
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
    <header className={styles.articleHeader}><Eyebrow>{post.category}</Eyebrow><h1>{post.title}</h1><p className={styles.standfirst}>{post.description}</p><div className={styles.byline}><span>Por {post.author.name}</span><time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>{post.updatedAt && <span>Actualizado: <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time></span>}</div></header>
    <div className={styles.articleCover}><Image src={post.image.src} alt={post.image.alt} fill priority sizes="(max-width: 900px) 100vw, 1100px"/></div>
    <div className={styles.body}>{post.content.map((block, index) => block.type === "heading" ? <h2 id={`seccion-${index}`} key={index}>{block.text}</h2> : block.type === "list" ? <ul key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul> : <p key={index}>{block.text}</p>)}</div>
    <aside className={styles.articleCta}><h2>¿Quieres aplicar esto a tu negocio?</h2><p>Cuéntanos qué necesitas mejorar y definimos contigo el siguiente paso.</p><Button href="/contacto">Hablemos de tu necesidad</Button></aside>
  </article>;
}
