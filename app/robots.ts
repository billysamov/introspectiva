import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

const DISALLOWED_PATHS = [
  "/api/",
  "/admin",
  "/chatbot",
  "/convertidor%20de%20imagen",
  "/dashboard%20teacher",
  "/gastos",
  "/libreria_briggite",
  "/registroboletas",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot", "Google-Extended"],
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
