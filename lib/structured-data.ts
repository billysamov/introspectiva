import { site, services, commonFaq, projects } from "./content";
import { whatsappUrl } from "./contact-channels";

const ORGANIZATION_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const BUSINESS_PHONE = "+51922394336";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getGlobalStructuredData() {
  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: site.name,
    alternateName: "Introspectiva",
    url: site.url,
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: new URL("/logo-lockup.svg", site.url).href,
    },
    image: new URL("/images/hero-sculpture.png", site.url).href,
    telephone: BUSINESS_PHONE,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    areaServed: [
      { "@type": "City", name: "Lima" },
      { "@type": "Country", name: "Perú" },
      { "@type": "Place", name: "Latinoamérica (remoto)" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE,
        contactType: "sales",
        availableLanguage: ["Spanish"],
        areaServed: "PE",
        url: `${site.url}/contacto`,
      },
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE,
        contactType: "customer service",
        availableLanguage: ["Spanish"],
        url: whatsappUrl,
      },
    ],
    knowsAbout: [
      "Diseño web",
      "Desarrollo web",
      "Tiendas online",
      "Comercio electrónico",
      "Sistemas a medida",
      "Aplicaciones web",
      "Identidad digital",
      "SEO técnico",
      "Next.js",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Introspectiva Studio",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: `${site.url}/servicios/${service.slug}`,
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "es-PE",
    publisher: { "@id": ORGANIZATION_ID },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

export function getFaqSchema(faqs: string[][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function getServicesOverviewStructuredData() {
  return [
    getBreadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Servicios", path: "/servicios" },
    ]),
    getFaqSchema(commonFaq),
  ];
}

export function getServiceDetailStructuredData(service: (typeof services)[number]) {
  const url = `${site.url}/servicios/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.detail,
      url,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: [
        { "@type": "City", name: "Lima" },
        { "@type": "Country", name: "Perú" },
      ],
      serviceType: service.tags.join(", "),
      audience: {
        "@type": "BusinessAudience",
        audienceType: service.audience,
      },
    },
    getBreadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Servicios", path: "/servicios" },
      { name: service.name, path: `/servicios/${service.slug}` },
    ]),
    getFaqSchema(service.faq),
  ];
}

export function getProjectDetailStructuredData(project: (typeof projects)[number]) {
  const url = `${site.url}/proyectos/${project.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      headline: project.label,
      description: project.summary,
      url,
      image: new URL(project.image, site.url).href,
      creator: { "@id": ORGANIZATION_ID },
      genre: project.category,
      keywords: project.scope.join(", "),
      inLanguage: "es-PE",
    },
    getBreadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Proyectos", path: "/proyectos" },
      { name: project.name, path: `/proyectos/${project.slug}` },
    ]),
  ];
}
