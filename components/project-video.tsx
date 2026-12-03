"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionSettings } from "./motion";

/** Real website recordings: defer downloads and stop playback outside the viewport. */
export function ProjectVideo({ src, poster, width, height, label, className, playback = "auto" }: {
  src: string; poster: string; width: number; height: number;
  label: string; className?: string; playback?: "hover" | "auto";
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { paused } = useMotionSettings();
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (loaded) ref.current?.load();
  }, [loaded, src]);

  useEffect(() => {
    if (playback !== "hover") return;
    // Listen on the whole project link, including its logo and caption.
    const target = ref.current?.closest("a") ?? ref.current?.parentElement;
    if (!target) return;
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setHovered(true);
      setLoaded(true);
    };
    const leave = () => setHovered(false);
    const focus = () => { setFocused(true); setLoaded(true); };
    const blur = (event: FocusEvent) => {
      if (!target.contains(event.relatedTarget as Node | null)) setFocused(false);
    };
    target.addEventListener("pointerenter", enter);
    target.addEventListener("pointerleave", leave);
    target.addEventListener("focusin", focus);
    target.addEventListener("focusout", blur);
    if (target.matches(":hover") && window.matchMedia("(hover: hover)").matches) {
      setHovered(true); setLoaded(true);
    }
    return () => {
      target.removeEventListener("pointerenter", enter);
      target.removeEventListener("pointerleave", leave);
      target.removeEventListener("focusin", focus);
      target.removeEventListener("focusout", blur);
    };
  }, [playback]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(motion.matches);
    const visibility = () => setPageVisible(!document.hidden);
    preference();
    visibility();
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLoaded(true); near.disconnect(); }
    }, { rootMargin: "200px" });
    const inView = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .1 });
    if (playback === "auto") near.observe(video);
    inView.observe(video);
    return () => {
      near.disconnect(); inView.disconnect();
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playback]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const active = playback === "auto" || hovered || focused;
    if (active && loaded && visible && pageVisible && !paused && !reduced && !saveData) {
      void video.play().catch(() => { /* Keep the poster if autoplay is unavailable. */ });
    } else video.pause();
  }, [loaded, visible, pageVisible, paused, reduced, playback, hovered, focused]);

  return <video ref={ref} poster={poster}
    width={width} height={height} className={className} muted loop playsInline
    disablePictureInPicture disableRemotePlayback preload="none" aria-label={label} aria-hidden={playback === "hover" || !loaded}>
    {loaded && <><source src={src.replace(/\.mp4$/, ".webm")} type="video/webm"/><source src={src} type="video/mp4"/></>}
    Tu navegador no puede reproducir este video.
  </video>;
}
