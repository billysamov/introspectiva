"use client";

import { useId, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { ProjectCapture } from "./project-media";
import styles from "./project-media.module.css";

type Capture = { src: string; width: number; height: number };

export function ProjectViews({ name, desktop, mobile }: { name: string; desktop: Capture; mobile: Capture }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const panelId = useId();
  const selected = view === "desktop" ? desktop : mobile;
  return <section className={styles.views} aria-label={`Versiones de la web de ${name}`}>
    <div className={styles.viewsHeader}>
      <div><h2>En escritorio y en tu móvil.</h2><p>Explora cómo se presenta la web en cada pantalla.</p></div>
      <div className={styles.viewControls} role="group" aria-label="Elegir vista del proyecto">
        <button type="button" aria-pressed={view === "desktop"} aria-controls={panelId} onClick={() => setView("desktop")}><Monitor size={18} aria-hidden="true"/>Escritorio</button>
        <button type="button" aria-pressed={view === "mobile"} aria-controls={panelId} onClick={() => setView("mobile")}><Smartphone size={18} aria-hidden="true"/>Móvil</button>
      </div>
    </div>
    <p className="sr-only" aria-live="polite">Vista {view === "desktop" ? "de escritorio" : "móvil"} seleccionada.</p>
    <div id={panelId} className={styles.selectedView}><ProjectCapture key={view} src={selected.src} name={name} width={selected.width} height={selected.height} caption={view === "desktop" ? "Vista de escritorio" : "Vista móvil"}/></div>
  </section>;
}
