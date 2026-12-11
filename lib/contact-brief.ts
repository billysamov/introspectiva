import type { ContactService } from "./contact.ts";

export type BriefValues = {
  company: string; business: string; audience: string; currentUrl: string;
  service: ContactService | ""; goal: string; situation: string;
  requirements: string[]; details: string; materials: string; deadline: string; budget: string; references: string;
};

export const BRIEF_SERVICES: { value: ContactService; label: string }[] = [
  { value: "corporativa", label: "Web para mi negocio" },
  { value: "landing", label: "Página para una campaña" },
  { value: "ecommerce", label: "Tienda online" },
  { value: "sistema", label: "Sistema para mi equipo" },
  { value: "asesoria", label: "Identidad, diseño u orientación" },
];

export const BRIEF_FEATURES: Record<ContactService, string[]> = {
  corporativa: ["Mostrar servicios", "Recibir consultas", "Mostrar proyectos", "Publicar artículos", "Reservas o citas"],
  landing: ["Presentar una oferta", "Recibir consultas", "Inscripciones", "Reservas", "Conectar una campaña"],
  ecommerce: ["Catálogo de productos", "Compra y pago online", "Pedidos por WhatsApp", "Stock y variantes", "Envíos", "Gestión de pedidos"],
  sistema: ["Clientes y pedidos", "Tareas y responsables", "Inventario", "Reportes", "Roles y permisos", "Conectar otras herramientas"],
  asesoria: ["Revisar mi marca", "Logo e identidad", "Mejorar mis pantallas", "Plantillas y componentes", "Necesito orientación"],
};

export function createBrief(initialService: ContactService | "" = ""): BriefValues {
  return { company: "", business: "", audience: "", currentUrl: "", service: initialService, goal: "", situation: "", requirements: [], details: "", materials: "", deadline: "", budget: "", references: "" };
}

export type BriefErrors = Partial<Record<keyof BriefValues, string>>;
export function validateBriefStep(values: BriefValues, step: number): BriefErrors {
  const errors: BriefErrors = {};
  if (step === 0) {
    if (values.company.trim().length < 2) errors.company = "Escribe el nombre de tu negocio o proyecto.";
    if (values.business.trim().length < 15) errors.business = "Cuéntanos qué ofreces en al menos 15 caracteres.";
  }
  if (step === 1) {
    if (!BRIEF_SERVICES.some(item => item.value === values.service)) errors.service = "Elige una opción; también puedes pedir orientación.";
    if (values.goal.trim().length < 15) errors.goal = "Describe qué quieres mejorar en al menos 15 caracteres.";
  }
  return errors;
}

/** Fits the existing contact API, consent and Supabase message field (max. 4,000 characters). */
export function buildBriefMessage(values: BriefValues): string {
  const entry = (label: string, value: string) => value.trim() ? `${label}: ${value.trim()}` : "";
  const service = BRIEF_SERVICES.find(item => item.value === values.service)?.label ?? "Por definir";
  const features = values.service ? values.requirements.filter(item => BRIEF_FEATURES[values.service as ContactService].includes(item)) : [];
  return [
    "BRIEF DE PROYECTO — INTROSPECTIVA",
    entry("Negocio o proyecto", values.company), entry("Qué ofrece", values.business), entry("A quién se dirige", values.audience), entry("Web o red actual", values.currentUrl),
    entry("Tipo de proyecto", service), entry("Qué quiere mejorar", values.goal), entry("Cómo lo resuelve hoy", values.situation),
    entry("Necesidades iniciales", features.join(", ")), entry("Detalle del alcance", values.details), entry(values.service === "sistema" ? "Información y herramientas actuales" : "Materiales disponibles", values.materials),
    entry("Plazo deseado", values.deadline), entry("Inversión orientativa", values.budget), entry("Referencias", values.references),
  ].filter(Boolean).join("\n\n");
}
