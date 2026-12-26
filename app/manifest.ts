import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Introspectiva",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#080b10",
    theme_color: "#2465f5",
    lang: "es-PE",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
