import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ABOUT_CONTENT, SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { FAQ_ITEMS } from "@/data/faq";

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
const seoTitle = "WordPress Developer in Madurai | Nivas Kumar, India";
const seoDescription =
  "Hire Nivas Kumar, a WordPress developer in Madurai, for responsive websites, WooCommerce stores, Elementor builds, SEO and performance optimization.";

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: "Nivas Kumar Portfolio",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "en-IN": canonicalUrl,
      "x-default": canonicalUrl,
    },
  },
  title: {
    default: seoTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: seoDescription,
  authors: [{ name: SITE_CONFIG.name, url: canonicalUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: canonicalUrl,
    siteName: "Nivas Kumar Portfolio",
    title: "WordPress Developer in Madurai | Nivas Kumar",
    description:
      "Freelance WordPress and Web Developer in Madurai, Tamil Nadu. Building responsive websites, WooCommerce stores and SEO-friendly experiences.",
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
    title: "WordPress Developer in Madurai | Nivas Kumar",
    description:
      "WordPress, Elementor and WooCommerce website development in Madurai and across India.",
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
      "max-video-preview": -1,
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
        jobTitle: "WordPress & Web Developer",
        description: ABOUT_CONTENT.summary,
        url: canonicalUrl,
        image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.photoPath}`,
        email: `mailto:${SITE_CONFIG.email}`,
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
        ...(verifiedSocialUrls.length > 0
          ? { sameAs: verifiedSocialUrls }
          : {}),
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
          "Google Analytics 4",
          "Google Tag Manager",
          "Meta Pixel",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalUrl}#website`,
        name: "Nivas Kumar Portfolio",
        description:
          "Portfolio of Nivas Kumar, WordPress and Web Developer in Madurai, Tamil Nadu, India.",
        url: canonicalUrl,
        inLanguage: "en-IN",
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
        inLanguage: "en-IN",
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
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faqpage`,
        url: `${canonicalUrl}#faq`,
        isPartOf: {
          "@id": `${canonicalUrl}#website`,
        },
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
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
