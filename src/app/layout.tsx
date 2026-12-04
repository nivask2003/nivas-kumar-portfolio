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
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Nivas Kumar S — WordPress & Front-End Developer in Madurai with 2+ years' experience building fast, SEO-ready Elementor Pro & WooCommerce websites.",
  keywords: [
    "Nivas Kumar S",
    "WordPress Developer",
    "Front-End Developer",
    "Elementor Pro",
    "WooCommerce Developer",
    "Core Web Vitals Optimization",
    "Madurai Web Developer",
    "Freelance WordPress Developer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: canonicalUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: canonicalUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description:
      "Building fast, bold, and responsive WordPress & WooCommerce websites with pixel-perfect design and strong Core Web Vitals.",
    images: [
      {
        url: "/images/nivas.webp",
        width: 1024,
        height: 1024,
        alt: SITE_CONFIG.aboutPhotoAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description:
      "Building fast, bold, and responsive WordPress & WooCommerce websites with pixel-perfect design.",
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
        jobTitle: SITE_CONFIG.title,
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
          "React",
          "Bootstrap 5",
          "Core Web Vitals",
          "Technical SEO",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalUrl}#website`,
        name: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
        url: canonicalUrl,
        inLanguage: "en",
        publisher: {
          "@id": `${canonicalUrl}#person`,
        },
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
