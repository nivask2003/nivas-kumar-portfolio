import type { Metadata } from "next";
import { ABOUT_CONTENT, SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
}

/** Ensures consistent canonical and schema URLs built from SITE_CONFIG.siteUrl. */
export function getAbsoluteUrl(path: string): string {
  const base = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  if (!path || path === "/") {
    return `${base}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

/** Shared Next.js Metadata factory enforcing canonical, hreflang, OG, and Twitter tags. */
export function createPageMetadata({
  title,
  description,
  path,
  image = SITE_CONFIG.photoPath,
  imageAlt = SITE_CONFIG.photoAlt,
  type = "website",
}: PageMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = getAbsoluteUrl(canonicalPath);

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    applicationName: "Nivas Kumar Portfolio",
    title: {
      absolute: title,
    },
    description,
    authors: [{ name: SITE_CONFIG.name, url: getAbsoluteUrl("/") }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "Nivas Kumar Portfolio",
      title,
      description,
      images: [
        {
          url: image,
          width: 1024,
          height: 1024,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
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
  };
}

export function getVerifiedSocialUrls(): string[] {
  return SOCIAL_LINKS.filter(
    (item) => item.name !== "WhatsApp" && item.href.startsWith("http")
  ).map((item) => item.href);
}

export function buildPersonNode() {
  const rootUrl = getAbsoluteUrl("/");
  const verifiedSocialUrls = getVerifiedSocialUrls();

  return {
    "@type": "Person",
    "@id": `${rootUrl}#person`,
    name: SITE_CONFIG.name,
    alternateName: "Nivas Kumar",
    jobTitle: "WordPress & Web Developer",
    description: ABOUT_CONTENT.summary,
    url: rootUrl,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.photoPath}`,
    email: SITE_CONFIG.email,
    telephone: "+919244544591",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      name: "Hello Technologies",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: ABOUT_CONTENT.education.institution,
    },
    ...(verifiedSocialUrls.length > 0 ? { sameAs: verifiedSocialUrls } : {}),
    knowsAbout: [
      "WordPress Development",
      "Elementor Pro",
      "WooCommerce",
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "MySQL",
      "React.js",
      "Bootstrap 5",
      "Responsive Web Design",
      "Core Web Vitals",
      "On-Page SEO",
      "Technical SEO",
      "Google Analytics 4",
      "Google Tag Manager",
      "Meta Pixel",
      "Hosting, SSL & DNS",
    ],
  };
}

export function buildProfessionalServiceNode() {
  const rootUrl = getAbsoluteUrl("/");
  const verifiedSocialUrls = getVerifiedSocialUrls();

  return {
    "@type": "ProfessionalService",
    "@id": `${rootUrl}#business`,
    name: "Nivas Kumar — WordPress & Web Development",
    url: rootUrl,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.photoPath}`,
    description:
      "Freelance WordPress, Elementor Pro, WooCommerce, responsive web design, speed optimization, and technical SEO services in Madurai, Tamil Nadu, and remotely across India.",
    email: SITE_CONFIG.email,
    telephone: "+919244544591",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Madurai" },
      { "@type": "AdministrativeArea", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    founder: {
      "@id": `${rootUrl}#person`,
    },
    ...(verifiedSocialUrls.length > 0 ? { sameAs: verifiedSocialUrls } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "WordPress & Web Development Services",
      itemListElement: [
        "WordPress Website Development",
        "WooCommerce Development",
        "Responsive Web Design",
        "WordPress Speed Optimization",
        "On-Page & Technical SEO",
      ].map((serviceName) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: serviceName,
          serviceType: serviceName,
        },
      })),
    },
  };
}

export function buildWebSiteNode() {
  const rootUrl = getAbsoluteUrl("/");

  return {
    "@type": "WebSite",
    "@id": `${rootUrl}#website`,
    name: "Nivas Kumar Portfolio",
    description:
      "Portfolio of Nivas Kumar S, WordPress and Web Developer in Madurai, Tamil Nadu, India.",
    url: rootUrl,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${rootUrl}#person`,
    },
  };
}

export function buildBreadcrumbNode(items: BreadcrumbEntry[], pagePath: string) {
  const pageUrl = getAbsoluteUrl(pagePath);

  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceNode(params: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
}) {
  const rootUrl = getAbsoluteUrl("/");
  const pageUrl = getAbsoluteUrl(params.path);

  return {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: pageUrl,
    provider: {
      "@id": `${rootUrl}#business`,
    },
    areaServed: [
      { "@type": "City", name: "Madurai" },
      { "@type": "AdministrativeArea", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function buildFaqNode(
  path: string,
  items: Array<{ question: string; answer: string }>
) {
  const rootUrl = getAbsoluteUrl("/");
  const pageUrl = getAbsoluteUrl(path);

  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    isPartOf: {
      "@id": `${rootUrl}#website`,
    },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
