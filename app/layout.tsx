import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Motion } from "@/components/motion";
import { BrandExperience } from "@/components/brand-experience";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { InteractiveCursor } from "@/components/interactive-cursor";
import { GoogleAnalytics } from "@/components/google-analytics";
import { site } from "@/lib/content";
import { getGlobalStructuredData, serializeJsonLd } from "@/lib/structured-data";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: { default: "Diseño web y sistemas para tu negocio | Introspectiva Studio", template: "%s | Introspectiva Studio" },
  description: site.description,
  keywords: [
    "diseño web Lima",
    "desarrollo web Perú",
    "tiendas online Perú",
    "sistemas a medida para negocios",
    "identidad digital",
    "estudio digital Lima",
    "Introspectiva Studio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: { type: "website", locale: "es_PE", siteName: site.name, title: "Diseño web y sistemas para tu negocio | Introspectiva Studio", description: site.description, images: [{ url: "/images/hero-sculpture.png", width: 1536, height: 1024, alt: "Webs y sistemas para pequeños negocios · Introspectiva Studio" }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const globalSchema = serializeJsonLd(getGlobalStructuredData());
  return (
    <html lang="es-PE">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: globalSchema }} />
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <InteractiveCursor />
        <Header />
        <Motion>
          <main id="contenido">{children}</main>
          <BrandExperience />
          <WhatsAppButton />
        </Motion>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
