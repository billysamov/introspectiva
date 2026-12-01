import type { MetadataRoute } from "next";
import { site, services, projects } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["", "/servicios", "/proyectos", "/estudio", "/contacto", "/privacidad", ...services.map(s=>`/servicios/${s.slug}`), ...projects.map(p=>`/proyectos/${p.slug}`)].map(path=>({url:`${site.url}${path}`,changeFrequency:path?"monthly":"weekly",priority:path?0.7:1}));
  const posts = getPublishedPosts();
  if (posts.length) pages.push({ url: `${site.url}/blog`, changeFrequency: "weekly", priority: 0.7, lastModified: new Date(Math.max(...posts.map(post => Date.parse(post.updatedAt ?? post.publishedAt)))) });
  return [...pages, ...posts.map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(post.updatedAt ?? post.publishedAt), changeFrequency: "monthly" as const, priority: 0.6 }))];
}
