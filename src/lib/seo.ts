import type { Metadata } from "next";
import { site } from "./site";

type PageSeo = { title: string; description: string; path: string; og?: string };

/** Unique title, description, canonical, Open Graph and Twitter card for a page. */
export function pageMetadata({ title, description, path, og = "default" }: PageSeo): Metadata {
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

const organizationId = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: site.url,
        logo: absoluteUrl("/icon-512.png"),
        description: site.description,
        ...(site.email && { email: site.email }),
        ...(site.phone && { telephone: site.phone }),
        ...(site.address && { address: site.address }),
        ...(site.instagram && { sameAs: [site.instagram] }),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function serviceSchema(name: string, description: string, path: string, areaServed = "India") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: absoluteUrl(path),
    areaServed,
    provider: { "@id": organizationId },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}
