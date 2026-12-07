export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLinkItem {
  name: "GitHub" | "LinkedIn" | "Twitter" | "Instagram";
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

export const SITE_CONFIG = {
  name: "Nivas Kumar S",
  logoText: "NIVAS",
  title: "WordPress Developer & Front-End Developer",
  siteUrl: "https://nivas-kumar-portfolio.vercel.app",
  email: "nivask457@gmail.com",
  phone: "+91 9244544591",
  phoneHref: "tel:+919244544591",
  location: "Madurai, Tamil Nadu, India",
  availability: "Open to Remote / Available for Freelance",
  cvPath: "/Nivas_Kumar_ATS_Resume_Updated.pdf",
  // TODO: Replace /public/images/nivas-hero.webp (transparent hero cutout) or /public/images/nivas.webp anytime.
  heroPhotoPath: "/images/nivas-hero.webp",
  photoPath: "/images/nivas.webp",
  photoAlt: "Nivas Kumar - WordPress and Web Developer",
  aboutPhotoAlt:
    "Nivas Kumar - WordPress and Web Developer portrait with 2+ years of agency experience",
  signaturePath: "/images/signature.webp",
  signatureAlt: "Handwritten signature of Nivas Kumar S",
  footerTagline:
    "Crafting fast, bold and beautiful websites that make an impact.",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Testimonials", href: "#testimonials", id: "testimonials" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const HERO_CONTENT = {
  eyebrow: "WordPress & Web Developer in Madurai",
  headlineLines: ["I BUILD", "FAST. BOLD.", "RESPONSIVE."] as const,
  intro:
    "I'm Nivas Kumar, a Web Developer and WordPress Developer in Madurai building fast, responsive websites and eCommerce experiences with clean code.",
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
  heading: "Turning Designs Into High-Converting Websites",
  summary:
    "Results-driven Web Developer in Madurai, Tamil Nadu with 2+ years of agency experience building responsive websites with WordPress, Elementor Pro and WooCommerce. I convert designs into pixel-perfect layouts, optimize Core Web Vitals and PageSpeed, configure eCommerce stores, and set up tracking with Google Analytics, GTM and Meta Pixel. I manage projects end to end, from domain and hosting setup to launch and maintenance.",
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

// TODO: Replace "#" placeholders with your real GitHub, LinkedIn, Twitter/X, and Instagram URLs.
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "GitHub",
    href: "#",
    ariaLabel: "Nivas Kumar S on GitHub",
  },
  {
    name: "LinkedIn",
    href: "#",
    ariaLabel: "Nivas Kumar S on LinkedIn",
  },
  {
    name: "Twitter",
    href: "#",
    ariaLabel: "Nivas Kumar S on X (Twitter)",
  },
  {
    name: "Instagram",
    href: "#",
    ariaLabel: "Nivas Kumar S on Instagram",
  },
];
