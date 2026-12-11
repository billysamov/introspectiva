"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ClipboardList, MessageCircle } from "lucide-react";
import { ContactForm } from "./contact-form";
import { BRIEF_FEATURES, BRIEF_SERVICES, buildBriefMessage, createBrief, validateBriefStep } from "@/lib/contact-brief";
import type { BriefErrors, BriefValues } from "@/lib/contact-brief";
import type { ContactService } from "@/lib/contact";
import styles from "./contact-experience.module.css";

const stages = ["Tu negocio", "Tu necesidad", "El alcance", "Revisar y enviar"];
const detailQuestions: Record<ContactService, { label: string; placeholder: string }> = {
  corporativa: { label: "¿Qué necesita encontrar una persona en tu web?", placeholder: "Servicios, información para cotizar, proyectos, reservas…" },
  landing: { label: "¿Qué oferta presentarás y qué debería hacer el visitante?", placeholder: "Promocionar un curso y recibir inscripciones, por ejemplo." },
  ecommerce: { label: "¿Qué vendes y cómo gestionas pedidos, pagos y entregas?", placeholder: "Tipo y cantidad aproximada de productos, cómo cobras y cómo entregas." },
  sistema: { label: "¿Qué proceso quieres ordenar y quiénes lo usarían?", placeholder: "Hoy 4 personas registran pedidos en Excel y coordinan entregas por chat…" },
  asesoria: { label: "¿Qué piezas o pantallas necesitas mejorar?", placeholder: "Logo, web, publicaciones, cotizaciones… También puedes decirnos que aún no lo sabes." },
};

function BriefField({ name, label, optional, error, children }: { name: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return <div className={styles.field}><label htmlFor={`brief-${name}`}>{label} {optional ? <span>(opcional)</span> : "*"}</label>{children}{error && <p className={styles.error} id={`brief-${name}-error`}>{error}</p>}</div>;
}

function ProjectBrief({ initialService, whatsappUrl, active, locked, onLockedChange }: { initialService: ContactService | ""; whatsappUrl: string; active: boolean; locked: boolean; onLockedChange: (locked: boolean) => void }) {
  const [values, setValues] = useState(() => createBrief(initialService));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BriefErrors>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const fields = useRef<HTMLFormElement>(null);
  const question = values.service ? detailQuestions[values.service] : detailQuestions.asesoria;
  const materials = values.service === "sistema"
    ? { label: "¿Con qué información trabaja tu equipo?", options: ["Hojas de cálculo o archivos", "Una herramienta que queremos reemplazar", "Varias herramientas y chats", "Estamos definiendo el proceso"] }
    : { label: "¿Con qué materiales cuentas?", options: ["Logo, textos e imágenes listos", "Tengo parte y necesito completar", "Necesito ayuda para crearlos", "No aplica a mi proyecto"] };
  const message = buildBriefMessage(values);

  function set<K extends keyof BriefValues>(key: K, value: BriefValues[K]) {
    setValues(previous => ({ ...previous, [key]: value, ...(key === "service" ? { requirements: [], details: "", materials: "" } : {}) }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
  }
  function move(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function next(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateBriefStep(values, step);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const key = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => (fields.current?.querySelector(`#brief-${key}`) as HTMLElement | null)?.focus());
      return;
    }
    move(Math.min(3, step + 1));
  }
  const aria = (key: keyof BriefValues) => ({ "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `brief-${key}-error` : undefined });
  const summary = [
    { title: "Tu negocio", edit: 0, rows: [["Nombre", values.company], ["Qué ofreces", values.business], ["Clientes", values.audience], ["Web o redes", values.currentUrl]] },
    { title: "Tu necesidad", edit: 1, rows: [["Proyecto", BRIEF_SERVICES.find(item => item.value === values.service)?.label ?? ""], ["Objetivo", values.goal], ["Situación actual", values.situation]] },
    { title: "Alcance inicial", edit: 2, rows: [["Necesidades", values.requirements.join(", ")], ["Detalles", values.details], ["Materiales", values.materials], ["Plazo", values.deadline], ["Inversión", values.budget], ["Referencias", values.references]] },
  ];

  return <div className={styles.brief}>
    <div className={styles.briefIntro}><ClipboardList size={23} aria-hidden="true"/><div><h2>Conozcamos tu proyecto.</h2><p>4 pasos. Responde lo que sepas; los detalles opcionales pueden quedar para la conversación.</p></div></div>
    <ol className={styles.progress} aria-label="Pasos del brief">{stages.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}><button type="button" disabled={index > step || locked} onClick={() => { if (index < step) move(index); }}><span>{index < step ? <Check size={14} aria-hidden="true"/> : index + 1}</span><span>{label}</span></button></li>)}</ol>
    <p className={styles.stepCount} role="status">PASO {step + 1} DE 4</p>
    <h3 className={styles.stepTitle} ref={heading} tabIndex={-1}>{["¿Qué hace tu negocio?", "¿Qué quieres mejorar?", "Demos forma a la idea.", "Revisa tu brief."][step]}</h3>
    <form ref={fields} onSubmit={next} noValidate hidden={step === 3}>
      {step === 0 && <div className={styles.fields}>
        <BriefField name="company" label="Nombre del negocio o proyecto" error={errors.company}><input id="brief-company" name="briefCompany" autoComplete="organization" value={values.company} maxLength={120} required onChange={e => set("company", e.target.value)} placeholder="También puede ser un proyecto que recién empieza" {...aria("company")}/></BriefField>
        <BriefField name="business" label="¿Qué productos o servicios ofreces?" error={errors.business}><textarea id="brief-business" value={values.business} maxLength={300} minLength={15} rows={3} required onChange={e => set("business", e.target.value)} placeholder="Por ejemplo: fabricamos muebles a medida para hogares y oficinas." {...aria("business")}/></BriefField>
        <BriefField name="audience" label="¿A quién le vendes o a quién quieres llegar?" optional><input id="brief-audience" value={values.audience} maxLength={200} onChange={e => set("audience", e.target.value)} placeholder="Personas, empresas, una zona o un sector…"/></BriefField>
        <BriefField name="currentUrl" label="Tu web o perfil principal en redes" optional><input id="brief-currentUrl" value={values.currentUrl} maxLength={200} onChange={e => set("currentUrl", e.target.value)} placeholder="Enlace o nombre de usuario"/></BriefField>
      </div>}
      {step === 1 && <div className={styles.fields}>
        <BriefField name="service" label="¿En qué podemos ayudarte?" error={errors.service}><select id="brief-service" required value={values.service} onChange={e => set("service", e.target.value as ContactService)} {...aria("service")}><option value="">Elige una opción</option>{BRIEF_SERVICES.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></BriefField>
        <BriefField name="goal" label="¿Qué te gustaría que funcionara mejor?" error={errors.goal}><textarea id="brief-goal" required value={values.goal} maxLength={350} minLength={15} rows={3} onChange={e => set("goal", e.target.value)} placeholder="Recibir más consultas, dejar de copiar pedidos, explicar mejor lo que vendo…" {...aria("goal")}/></BriefField>
        <BriefField name="situation" label="¿Cómo lo haces hoy y qué te complica?" optional><textarea id="brief-situation" value={values.situation} maxLength={350} rows={3} onChange={e => set("situation", e.target.value)} placeholder="Nos ayuda a entender el problema antes de pensar en una solución."/></BriefField>
      </div>}
      {step === 2 && <div className={styles.fields}>
        <fieldset className={styles.features}><legend>¿Qué debería incluir? <span>(opcional)</span></legend><p>Marca lo que tengas en mente. El alcance se confirma en la propuesta.</p><div>{(values.service ? BRIEF_FEATURES[values.service] : []).map(feature => <label key={feature}><input type="checkbox" checked={values.requirements.includes(feature)} onChange={e => set("requirements", e.target.checked ? [...values.requirements, feature] : values.requirements.filter(item => item !== feature))}/><span>{feature}</span></label>)}</div></fieldset>
        <BriefField name="details" label={question.label} optional><textarea id="brief-details" value={values.details} maxLength={350} rows={3} onChange={e => set("details", e.target.value)} placeholder={question.placeholder}/></BriefField>
        <BriefField name="materials" label={materials.label} optional><select id="brief-materials" value={values.materials} onChange={e => set("materials", e.target.value)}><option value="">Por definir</option>{materials.options.map(option => <option key={option}>{option}</option>)}</select></BriefField>
        <div className={styles.twoColumns}><BriefField name="deadline" label="¿Cuándo te gustaría tenerlo?" optional><select id="brief-deadline" value={values.deadline} onChange={e => set("deadline", e.target.value)}><option value="">No tengo una fecha fija</option><option>En el próximo mes</option><option>En 1 a 3 meses</option><option>Más adelante</option><option>Necesito coordinar una fecha</option></select></BriefField><BriefField name="budget" label="Inversión orientativa" optional><select id="brief-budget" value={values.budget} onChange={e => set("budget", e.target.value)}><option value="">Necesito orientación</option><option>Menos de S/ 1,000</option><option>S/ 1,000 – S/ 3,000</option><option>S/ 3,000 – S/ 6,000</option><option>Más de S/ 6,000</option></select></BriefField></div>
        <details className={styles.references}><summary>¿Tienes referencias que quieras compartir?</summary><BriefField name="references" label="Enlaces y qué te gusta de ellos" optional><textarea id="brief-references" value={values.references} maxLength={250} rows={2} onChange={e => set("references", e.target.value)} placeholder="Puede ser una web, una herramienta o un competidor. Cuéntanos qué te sirve como referencia."/></BriefField></details>
      </div>}
      <div className={styles.actions}>{step > 0 && <button className={styles.back} type="button" onClick={() => move(step - 1)}><ArrowLeft size={16}/> Atrás</button>}<button type="submit" className="button">{step === 2 ? "Revisar mi brief" : "Continuar"} <ArrowRight size={17}/></button></div>
    </form>
    <div hidden={step !== 3}>
      <p className={styles.reviewNote}>Este es un punto de partida, no una cotización automática. Puedes editar tus respuestas antes de enviarlas.</p>
      {summary.map(group => <section className={styles.summary} key={group.title}><div><h4>{group.title}</h4><button type="button" disabled={locked} onClick={() => move(group.edit)} aria-label={`Editar ${group.title.toLowerCase()}`}>Editar</button></div><dl>{group.rows.filter(([,value]) => value.trim()).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{!group.rows.some(([,value]) => value.trim()) && <p>Lo definimos en la conversación.</p>}</section>)}
    </div>
    <div hidden={step !== 3} className={styles.finalForm}>{active && <ContactForm initialService={initialService} whatsappUrl={whatsappUrl} onLockedChange={onLockedChange} brief={{ company: values.company, service: values.service, budget: values.budget, message }}/>}</div>
    <p className={styles.privacyNote}>Las respuestas se envían solo al pulsar «Enviar mi brief». <Link href="/privacidad">Cómo usamos tus datos</Link>.</p>
  </div>;
}

export function ContactExperience({ initialService = "", initialMode = "brief", whatsappUrl }: { initialService?: ContactService | ""; initialMode?: "brief" | "quick"; whatsappUrl: string }) {
  const [mode, setMode] = useState(initialMode);
  const [locked, setLocked] = useState(false);
  return <div className={styles.experience}>
    <div className={styles.modes} aria-label="Cómo quieres contarnos tu proyecto"><button type="button" disabled={locked} aria-pressed={mode === "brief"} onClick={() => setMode("brief")}><ClipboardList size={19}/><span>Brief guiado<small>Conozcamos tu negocio</small></span></button><button type="button" disabled={locked} aria-pressed={mode === "quick"} onClick={() => setMode("quick")}><MessageCircle size={19}/><span>Consulta rápida<small>Ya tengo una idea concreta</small></span></button></div>
    <div hidden={mode !== "brief"}><ProjectBrief initialService={initialService} whatsappUrl={whatsappUrl} active={mode === "brief"} locked={locked} onLockedChange={setLocked}/></div>
    {mode === "quick" && <ContactForm initialService={initialService} whatsappUrl={whatsappUrl} onLockedChange={setLocked}/>}
  </div>;
}
