import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Portfolio of Nivas Kumar S — WordPress Developer & Front-End Developer in Madurai, India with 2+ years of agency experience building fast, responsive, high-converting WordPress, Elementor Pro, and WooCommerce websites.",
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
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description:
      "Building fast, bold, and responsive WordPress & WooCommerce websites with pixel-perfect design and strong Core Web Vitals.",
    images: [
      {
        url: "/images/nivas.webp",
        width: 800,
        height: 800,
        alt: SITE_CONFIG.photoAlt,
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
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.title,
    url: SITE_CONFIG.siteUrl,
    email: `mailto:${SITE_CONFIG.email}`,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
