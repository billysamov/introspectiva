"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Check, MessageSquare, Monitor, RotateCcw, Workflow } from "lucide-react";
import gsap from "gsap";
import { useMotionSettings } from "./motion";
import styles from "./problem-break.module.css";

const problems = [
  {
    id: "web", icon: Monitor, label: "No entienden lo que vendo.",
    title: "Una oferta que se entiende de un vistazo.",
    description: "Ordenamos qué ofreces, para quién y cómo contactarte. Tu cliente encuentra la información que necesita para dar el siguiente paso.",
    service: "corporativa", scraps: ["¿Qué servicios tienen?", "¿Dónde veo sus trabajos?", "¿Cómo pido información?"],
  },
  {
    id: "orders", icon: MessageSquare, label: "Mis pedidos están repartidos entre chats.",
    title: "Cada pedido, con su estado y su siguiente paso.",
    description: "Reunimos solicitudes, datos del cliente y pendientes en un mismo lugar. Tu equipo puede ver qué falta y quién lo está atendiendo.",
    service: "sistema", scraps: ["El pedido está en otro chat.", "¿Quién tiene los datos?", "¿Ya lo enviamos?"],
  },
  {
    id: "tasks", icon: Workflow, label: "Repito las mismas tareas todos los días.",
    title: "Un proceso que avanza sin volver a empezar.",
    description: "Conectamos los pasos que hoy repites: registrar una solicitud, asignarla y avisar al responsable. Definimos qué conviene automatizar en tu negocio.",
    service: "sistema", scraps: ["Copiar los datos otra vez.", "Asignar la misma tarea.", "Enviar el mismo aviso."],
  },
] as const;

function ResultScene({ kind }: { kind: string }) {
  if (kind === "web") return <div className={styles.web}>
    <div className={styles.webNav}><strong>Tu negocio.</strong><span>Servicios · Trabajos · Contacto</span></div>
    <div className={styles.webHero}><span>SERVICIOS PARA TU HOGAR</span><strong>Tu próximo espacio,<br/>bien resuelto.</strong><p>Remodelación, mantenimiento y acabados.</p><b data-result-item>Solicitar una cotización</b></div>
    <div className={styles.webServices}><span><Check size={15}/> Qué hacemos</span><span><Check size={15}/> Cómo trabajamos</span><span><Check size={15}/> Cómo contactarnos</span></div>
  </div>;
  if (kind === "orders") return <div className={styles.orders}>
    <div className={styles.dashboardHeading}><strong>Pedidos, en orden.</strong><span>Tu equipo · Un mismo lugar</span></div>
    <div className={styles.columns}>{[
      {label:"Por confirmar",name:"Pedido de Ana",task:"Revisar disponibilidad",owner:"Comercial"},
      {label:"En preparación",name:"Pedido de Luis",task:"Preparar el envío",owner:"Almacén"},
      {label:"Entregado",name:"Pedido de Rosa",task:"Entrega confirmada",owner:"Atención"},
    ].map(item=><div key={item.label}><span>{item.label}</span><article data-result-item><i/><strong>{item.name}</strong><p>{item.task}</p><small>{item.owner}</small></article></div>)}</div>
    <div className={styles.resultFoot}><Check size={16}/> Cada persona sabe qué sigue.</div>
  </div>;
  return <div className={styles.workflow}>
    <div className={styles.dashboardHeading}><strong>Una solicitud. Un recorrido.</strong><span>Flujo de ejemplo</span></div>
    {[
      ["Solicitud recibida", "Los datos se registran una sola vez."],
      ["Responsable asignado", "La tarea llega a la persona indicada."],
      ["Aviso enviado", "El equipo puede continuar el trabajo."],
    ].map(([title,description])=><div className={styles.flowStep} data-result-item key={title}><span><Check size={16}/></span><div><strong>{title}</strong><p>{description}</p></div><small>LISTO</small></div>)}
  </div>;
}

export function ProblemBreak() {
  const [selected, setSelected] = useState(0);
  const [replay, setReplay] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [phase, setPhase] = useState("solution");
  const { paused } = useMotionSettings();
  const scene = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const problem = problems[selected];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setVisible(true); observer.disconnect(); }
    }, { threshold: .25 });
    if (scene.current) observer.observe(scene.current);
    return () => { preference.removeEventListener("change", update); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!scene.current) return;
    let completionTimer: ReturnType<typeof setTimeout> | undefined;
    const stopped = paused || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (stopped || !visible) {
        gsap.set("[data-problem-mess]", { autoAlpha: 0 });
        gsap.set("[data-problem-result]", { autoAlpha: 1, y: 0 });
        setPhase("solution");
        return;
      }
      setPhase("problem");
      const scraps = gsap.utils.toArray<HTMLElement>("[data-problem-scrap]");
      gsap.set("[data-problem-mess]", { autoAlpha: 1 });
      gsap.set("[data-problem-result]", { autoAlpha: 0, y: 24 });
      gsap.set(scraps, { x: 0, y: 0, rotation: i => [-7, 5, -3][i], opacity: 1 });
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(scraps, { y: 35, opacity: 0, duration: .55, stagger: .1 })
        .to(scraps, { x: i => (i - 1) * -36, y: -12, rotation: 0, opacity: 0, duration: .55, stagger: .06 }, "+=.8")
        .set("[data-problem-mess]", { autoAlpha: 0 })
        .call(() => setPhase("solution"))
        .to("[data-problem-result]", { autoAlpha: 1, y: 0, duration: .65 })
        .from("[data-result-item]", { y: 12, opacity: 0, duration: .4, stagger: .08 }, "<.15");
      // A throttled rendering loop must not leave the example on the problem.
      completionTimer = setTimeout(() => timeline.progress(1), 3200);
    }, scene);
    return () => { if (completionTimer) clearTimeout(completionTimer); context.revert(); };
  }, [selected, replay, visible, paused, reduced]);

  return <section id="soluciones" className={styles.section} aria-labelledby="problem-break-title">
    <div className="wrap">
      <div className={styles.heading}><span className={styles.eyebrow}>¿TE SUENA?</span><h2 id="problem-break-title">Tu negocio creció.<br/><span>¿Tu forma de trabajar también?</span></h2></div>
      <div className={styles.grid}>
        <div className={styles.choices}>
          <p>Elige lo que más te cuesta hoy.</p>
          <div className={styles.options} role="group" aria-label="Qué problema necesitas resolver">{problems.map((item,index)=>{const Icon=item.icon;return <button type="button" key={item.id} aria-pressed={selected===index} aria-controls={panelId} data-sound="select" onClick={()=>setSelected(index)}><Icon size={21} aria-hidden="true"/><span>{item.label}</span><i aria-hidden="true">{selected===index && <Check size={15}/>}</i></button>;})}</div>
          <Link href="/servicios" className={styles.allServices}>Ver todas las soluciones</Link>
        </div>
        <div id={panelId} className={styles.response}>
          <div className={styles.demo}>
            <div className={styles.demoBar}><span>{phase==="problem" ? "CUANDO TODO ESTÁ DISPERSO" : "UN SIGUIENTE PASO MÁS CLARO"}</span><button type="button" aria-label="Volver a ver la transformación" disabled={paused||reduced} onClick={()=>setReplay(value=>value+1)}><RotateCcw size={15}/> Volver a ver</button></div>
            <div className={styles.scene} ref={scene} aria-hidden="true">
              <div className={styles.mess} data-problem-mess>{problem.scraps.map((text,index)=><div className={styles.scrap} data-problem-scrap key={index}><MessageSquare size={19}/><span>{text}</span><small>{["Un mensaje","Otro archivo","Un pendiente"][index]}</small></div>)}</div>
              <div className={styles.result} data-problem-result><ResultScene kind={problem.id}/></div>
            </div>
            <span className={styles.demoNote}>Demostración ilustrativa</span>
          </div>
          <div className={styles.answer} aria-live="polite" aria-atomic="true"><h3>{problem.title}</h3><p>{problem.description}</p></div>
          <Link href={`/contacto?servicio=${problem.service}`} className={styles.cta}>Quiero resolver esto</Link>
        </div>
      </div>
    </div>
  </section>;
}
