import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ABOUT_CONTENT, SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const canonicalUrl = `${SITE_CONFIG.siteUrl}/`;
const seoTitle = "Nivas Kumar | WordPress & Web Developer in Madurai";
const seoDescription =
  "I'm Nivas Kumar, a Web and WordPress Developer in Madurai, creating responsive websites, eCommerce solutions and modern web experiences.";

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: canonicalUrl,
  },
  title: {
    default: seoTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: seoDescription,
  keywords: [
    "Nivas Kumar Web Developer",
    "WordPress Developer in Madurai",
    "Freelance Web Developer in Madurai",
    "Website Developer in Tamil Nadu",
    "Full Stack Web Developer",
    "React.js Developer",
    "UI/UX Designer in Madurai",
    "Professional Website Developer",
    "E-commerce Website Developer",
    "WordPress Website Designer",
    "Nivas Kumar Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.name, url: canonicalUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: canonicalUrl,
    siteName: "Nivas Kumar Portfolio",
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: "/images/nivas.webp",
        width: 1024,
        height: 1024,
        alt: SITE_CONFIG.photoAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/images/nivas.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const verifiedSocialUrls = SOCIAL_LINKS.map((item) => item.href).filter(
    (href) => href.startsWith("http")
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${canonicalUrl}#person`,
        name: SITE_CONFIG.name,
        alternateName: "Nivas Kumar",
        jobTitle: "Web Developer & WordPress Developer",
        description: ABOUT_CONTENT.summary,
        url: canonicalUrl,
        image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.photoPath}`,
        email: `mailto:${SITE_CONFIG.email}`,
        telephone: SITE_CONFIG.phone,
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
        ...(verifiedSocialUrls.length > 0
          ? { sameAs: verifiedSocialUrls }
          : {}),
        knowsAbout: [
          "WordPress",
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
          "UI/UX Design",
          "Core Web Vitals",
          "Technical SEO",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalUrl}#website`,
        name: "Nivas Kumar Portfolio",
        url: canonicalUrl,
        inLanguage: "en",
        publisher: {
          "@id": `${canonicalUrl}#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${canonicalUrl}#profilepage`,
        url: canonicalUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: "en",
        isPartOf: {
          "@id": `${canonicalUrl}#website`,
        },
        mainEntity: {
          "@id": `${canonicalUrl}#person`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.heroPhotoPath}`,
        },
        breadcrumb: {
          "@id": `${canonicalUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-brand-bg font-sans text-brand-text antialiased selection:bg-brand-accent selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-accent-btn focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
