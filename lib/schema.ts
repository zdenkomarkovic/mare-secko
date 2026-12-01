import { BUSINESS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";
import { SERVICES } from "./data/services";
import type { FaqItem } from "@/components/ui/Faq";

export const BUSINESS_ID = `${SITE_URL}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    telephone: BUSINESS.phoneTel,
    image: `${SITE_URL}/og-image.jpg`,
    areaServed: [
      { "@type": "City", name: "Beograd" },
      { "@type": "Country", name: "Srbija" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Beograd",
      addressCountry: "RS",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usluge",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${SITE_URL}/usluge/${s.slug}`,
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "sr-Latn-RS",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
  areaName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    ...(opts.image && { image: `${SITE_URL}${opts.image}` }),
    provider: { "@id": BUSINESS_ID },
    areaServed: opts.areaName
      ? { "@type": "City", name: opts.areaName }
      : { "@type": "Country", name: "Srbija" },
  };
}
