import Image from "next/image";
import { BrandMark } from "./brand";
import { ProjectVideo } from "./project-video";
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

type VideoView = { src: string; poster: string; width: number; height: number };

export function ProjectPreview({ project }: { project: ProjectIdentityData & { desktopVideo: VideoView; mobileVideo: VideoView } }) {
  return <div className={`${styles.presentation} ${styles[project.slug] ?? ""}`}>
    <div className={styles.brandArea}><ProjectIdentity project={project}/></div>
    <div className={`${styles.preview} ${styles.dualPreview}`}>
      <ProjectVideo {...project.desktopVideo} playback="hover" className={styles.previewImage} label={`Recorrido en escritorio de ${project.name}`}/>
      <ProjectVideo {...project.mobileVideo} playback="hover" className={`${styles.previewImage} ${styles.mobilePreview}`} label={`Recorrido móvil de ${project.name}`}/>
    </div>
    <span className={styles.view}>Explorar proyecto</span>
  </div>;
}

export function ProjectCapture({ src, poster, name, width, height, caption }: VideoView & { name: string; caption: string }) {
  return <figure className={`${styles.figure} ${height > width ? styles.portrait : ""}`}>
    <div className={styles.captureStage}><ProjectVideo src={src} poster={poster} width={width} height={height} label={`${caption} de ${name}`}/></div>
    <figcaption><span>{caption} · Recorrido en video</span><a href={src.replace(/\.mp4$/, ".webm")} target="_blank" rel="noopener noreferrer" aria-label={`Abrir video: ${caption} de ${name} (nueva pestaña)`}>Abrir video completo</a></figcaption>
  </figure>;
}
