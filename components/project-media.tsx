import Image from "next/image";
import { BrandMark } from "./brand";
import styles from "./project-media.module.css";

type ProjectIdentityData = {
  name: string;
  slug: string;
  logo?: string;
};

export function ProjectIdentity({ project, large = false }: { project: ProjectIdentityData; large?: boolean }) {
  return <div className={`${styles.identity} ${large ? styles.identityLarge : ""}`}>
    {project.logo ? <Image src={project.logo} alt={`Logo de ${project.name}`} fill sizes={large ? "340px" : "260px"}/>
      : <div className={styles.studioIdentity}><BrandMark/><span>introspectiva<small>STUDIO</small></span></div>}
  </div>;
}

export function ProjectPreview({ project }: { project: ProjectIdentityData & { image: string; imageWidth: number; imageHeight: number; mobileImage?: string; mobileWidth?: number; mobileHeight?: number } }) {
  return <div className={`${styles.presentation} ${styles[project.slug] ?? ""}`}>
    <div className={styles.brandArea}><ProjectIdentity project={project}/></div>
    <div className={`${styles.preview} ${project.mobileImage ? styles.dualPreview : ""}`}>
      <Image className={styles.previewImage} src={project.image} alt={`${project.mobileImage ? "Vista de escritorio" : "Vista completa"} de la web de ${project.name}`} width={project.imageWidth} height={project.imageHeight} unoptimized sizes="(max-width: 700px) 75vw, 35vw"/>
      {project.mobileImage && <Image className={`${styles.previewImage} ${styles.mobilePreview}`} src={project.mobileImage} alt={`Vista móvil de la web de ${project.name}`} width={project.mobileWidth} height={project.mobileHeight} unoptimized sizes="(max-width: 700px) 24vw, 12vw"/>}
    </div>
    <span className={styles.view}>Explorar proyecto</span>
  </div>;
}

export function ProjectCapture({ src, name, width, height, caption }: { src: string; name: string; width: number; height: number; caption: string }) {
  return <figure className={`${styles.figure} ${height > width ? styles.portrait : ""}`}>
    <div className={styles.captureStage}><Image src={src} alt={`${caption} de ${name}, sin recortar`} width={width} height={height} unoptimized sizes={height > width ? "(max-width: 600px) 85vw, 440px" : "(max-width: 800px) 90vw, 1200px"}/></div>
    <figcaption><span>{caption}</span><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir captura completa: ${caption} de ${name} (nueva pestaña)`}>Abrir captura completa</a></figcaption>
  </figure>;
}
