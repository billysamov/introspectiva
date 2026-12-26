import { site, services, projects, commonFaq } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";
import { whatsappUrl } from "@/lib/contact-channels";

export const dynamic = "force-static";

export function GET() {
  const posts = getPublishedPosts();

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Sobre el negocio",
    `- Nombre: ${site.name}`,
    `- Sitio web: ${site.url}`,
    "- Ubicación: Lima, Perú (atención presencial y remota para todo el Perú y Latinoamérica)",
    "- Especialidad: Diseño y desarrollo web, tiendas online (eCommerce), sistemas a medida e identidad digital para pequeños negocios y empresas de servicios.",
    `- Contacto comercial: ${site.url}/contacto`,
    `- WhatsApp directo: +51 922 394 336 (${whatsappUrl})`,
    "",
    "## Servicios principales",
    ...services.map(
      (service) =>
        `- [${service.name}](${site.url}/servicios/${service.slug}): ${service.description} Incluye: ${service.includes.join("; ")}.`
    ),
    "",
    "## Proyectos publicados",
    ...projects.map(
      (project) =>
        `- [${project.name}](${site.url}/proyectos/${project.slug}) (${project.category} · ${project.sector}): ${project.summary}`
    ),
    "",
    "## Artículos y guías del blog",
    ...posts.map(
      (post) =>
        `- [${post.title}](${site.url}/blog/${post.slug}): ${post.description}`
    ),
    "",
    "## Preguntas frecuentes",
    ...commonFaq.flatMap(([question, answer]) => [`- **${question}** ${answer}`]),
    "",
    "## Mapa de páginas clave",
    `- Inicio: ${site.url}/`,
    `- Servicios: ${site.url}/servicios`,
    `- Proyectos: ${site.url}/proyectos`,
    `- Estudio / Nosotros: ${site.url}/estudio`,
    `- Blog: ${site.url}/blog`,
    `- Contacto y brief guiado: ${site.url}/contacto`,
    `- Privacidad: ${site.url}/privacidad`,
    `- Sitemap XML: ${site.url}/sitemap.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
