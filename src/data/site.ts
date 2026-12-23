export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLinkItem {
  name: "GitHub" | "LinkedIn" | "Twitter" | "Instagram" | "WhatsApp";
  href: string;
  ariaLabel: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

const DEFAULT_SITE_URL = "https://nivas-kumar-portfolio.vercel.app";

export const SITE_CONFIG = {
  name: "Nivas Kumar S",
  logoText: "NIVAS",
  title: "WordPress Developer & Front-End Developer",
  // Single domain variable — change NEXT_PUBLIC_SITE_URL or DEFAULT_SITE_URL when moving to a custom domain.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(
    /\/+$/,
    ""
  ),
  email: "nivask457@gmail.com",
  phone: "+91 8098988198",
  phoneHref: "tel:+918098988198",
  location: "Madurai, Tamil Nadu, India",
  availability: "Open to Remote / Available for Freelance",
  cvPath: "/Nivas_Kumar_ATS_Resume_Updated.pdf",
  // TODO: Replace /public/images/nivas-hero.webp (transparent hero cutout) or /public/images/nivas.webp anytime.
  heroPhotoPath: "/images/nivas-hero.webp",
  photoPath: "/images/nivas.webp",
  photoAlt: "Nivas Kumar, WordPress and Web Developer in Madurai",
  aboutPhotoAlt: "Portrait of Nivas Kumar, Web Developer",
  signaturePath: "/images/signature.webp",
  signatureAlt: "Nivas Kumar signature",
  footerTagline:
    "Crafting fast, bold and responsive WordPress & WooCommerce websites in Madurai and across India.",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Services", href: "/services", id: "services" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "FAQs", href: "/#faq", id: "faq" },
  { label: "Contact", href: "/contact", id: "contact" },
];

export const HERO_CONTENT = {
  eyebrow: "WordPress & Web Developer in Madurai",
  headlineLines: [
    "WordPress Developer in Madurai",
    "Building Fast, Responsive",
    "Websites",
  ] as const,
  intro:
    "Helping businesses create professional websites, powerful online stores, and better digital experiences with WordPress, Elementor Pro, WooCommerce, and clean code.",
  primaryCta: {
    label: "View My Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download CV",
    href: SITE_CONFIG.cvPath,
  },
  availabilityBadge: {
    prefix: "Available for",
    label: "Freelance",
    sublabel: "Open to Remote",
  },
  codeCard: {
    variableName: "nivas",
    entries: [
      { key: "name", value: "Nivas Kumar S" },
      { key: "role", value: "WordPress & Front-End Developer" },
      { key: "passion", value: "Building fast, high-converting websites" },
      { key: "code", value: "Clean, Scalable, Performant" },
    ],
  },
} as const;

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  badgeNumber: "2+",
  badgeLabel: "Years of Experience",
  heading: "About Nivas Kumar, WordPress & Web Developer",
  summary:
    "I'm Nivas Kumar S, a WordPress and Web Developer based in Madurai, Tamil Nadu, India, with 2+ years of professional experience building responsive, user-friendly websites for small businesses, schools, agencies, and remote clients across India. I specialize in WordPress website development, Elementor Pro, WooCommerce stores, payment gateway integrations, Core Web Vitals speed optimization, on-page SEO, and Google Analytics 4, Google Tag Manager, and Meta Pixel tracking.",
  checklist: [
    "Pixel-Perfect Design Implementation",
    "Fully Responsive",
    "Core Web Vitals Optimized",
    "On-Page & Technical SEO",
    "WooCommerce & eCommerce",
    "GA / GTM / Meta Pixel Tracking",
    "Hosting, SSL & DNS Setup",
    "Great Communication",
  ],
  experiences: [
    {
      role: "Web Developer",
      company: "Hello Technologies",
      period: "2026 – Present",
      highlights: [
        "Develop responsive WordPress websites using Elementor, converting UI/UX designs into pixel-perfect, mobile-optimized layouts for corporate and service-based clients.",
        "Build and customize lead-generation landing pages and integrate third-party APIs and plugins.",
        "Perform cross-browser and cross-device testing prior to deployment.",
      ],
    },
    {
      role: "WordPress Developer",
      company: "MBG Card Pvt. Ltd",
      period: "2025 – 2026",
      highlights: [
        "Developed and managed responsive service-based websites with custom WordPress themes.",
        "Optimized site structure, Core Web Vitals, and on-page SEO to improve search visibility and client leads.",
        "Configured domains, hosting environments, SSL certificates, and DNS settings across client projects.",
      ],
    },
    {
      role: "WordPress Developer",
      company: "PSV Media",
      period: "2024 – 2025",
      highlights: [
        "Built and customized eCommerce, service, and blog websites using WordPress and WooCommerce, including product setup, payment gateways, and checkout flows.",
        "Implemented website performance enhancements including image optimization, caching, and CSS/script optimization.",
      ],
    },
  ] as ExperienceItem[],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Mannar Thirumalai Naicker College",
    period: "2021 – 2024",
  } as EducationItem,
};

// Only verified, active public profiles should be listed here (no placeholder "#" links).
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "GitHub",
    href: "https://github.com/nivask2003",
    ariaLabel: "Nivas Kumar S on GitHub",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nivas-kumar-s-287941248/",
    ariaLabel: "Nivas Kumar S on LinkedIn",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mr._perfect_2003/",
    ariaLabel: "Nivas Kumar S on Instagram",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/918098988198",
    ariaLabel: "Chat with Nivas Kumar S on WhatsApp (+91 8098988198)",
  },
];
