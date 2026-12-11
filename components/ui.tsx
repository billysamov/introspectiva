import Link from "next/link";
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react";
import { projects } from "@/lib/content";
import { HeroSection } from "./hero-section";
import type { HeroVariant } from "./hero-backdrop";
import { ProjectPreview } from "./project-media";
import { getServiceWhatsAppUrl } from "@/lib/contact-channels";

export function Button({ href, children, light = false, secondary = false }: { href: string; children: React.ReactNode; light?: boolean; secondary?: boolean }) {
  return <Link className={`button ${light ? "button-light" : ""} ${secondary ? "button-secondary" : ""}`} href={href}>{children}<ArrowUpRight size={20}/></Link>;
}
export function Eyebrow({ children, number }: { children: React.ReactNode; number?: string }) { return <div className="eyebrow">{number && <span className="eyebrow-number">/{number}</span>}<span>{children}</span></div>; }
export function PageIntro({ eyebrow, title, accent, description, variant = "work" }: { eyebrow: string; title: string; accent?: string; description: string; variant?: HeroVariant }) {
  return <HeroSection variant={variant} quiet={variant === "legal"}><div className="page-intro page-enter wrap"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}{accent && <><br/><span className="text-blue">{accent}</span></>}</h1><p>{description}</p></div></HeroSection>;
}
export function ProjectCard({ project }: { project: typeof projects[number]; index?: number }) {
  return <Link href={`/proyectos/${project.slug}`} className={`project-card project-${project.color}`} data-reveal><ProjectPreview project={project}/><div className="project-caption"><div><h3>{project.name}</h3><p>{project.sector}</p></div><span>{project.category}</span></div></Link>;
}
export function Faq({ items }: { items: string[][] }) { return <div className="faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={20}/></summary><p>{answer}</p></details>)}</div>; }
export function ContactCta({ businessFocused = false, whatsappService }: { businessFocused?: boolean; whatsappService?: string } = {}) {
  return <section className="contact-cta wrap" data-reveal><Eyebrow>{businessFocused ? "EMPECEMOS POR LO QUE NECESITAS" : "EL SIGUIENTE PASO ES CONTIGO"}</Eyebrow><div><h2>{businessFocused ? <>Tu próximo paso:<br/><span>resolver lo que te frena.</span></> : <>Las buenas ideas<br/>merecen <span>una gran web.</span></>}</h2>{whatsappService ? <a className="round-cta" href={getServiceWhatsAppUrl(whatsappService)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${whatsappService} por WhatsApp (se abre en otra pestaña)`}><ArrowUpRight/></a> : <Link className="round-cta" href="/contacto" aria-label={businessFocused ? "Cuéntanos qué necesitas resolver" : "Cuéntanos tu proyecto"}><ArrowUpRight/></Link>}</div><p>{businessFocused ? "Cuéntanos qué te cuesta gestionar o qué no entienden tus clientes. Definimos contigo por dónde empezar." : "Cuéntanos qué tienes en mente. Le damos forma juntos."}</p></section>;
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) { return <Link className="text-link" href={href}>{children}<ArrowRight size={18}/></Link>; }
