import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import type { FaqItem } from "./faq";

export type ServiceSlug =
  | "wordpress-development"
  | "woocommerce-development"
  | "responsive-web-design"
  | "speed-optimization"
  | "seo";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicePageData {
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  navLabel: string;
  serviceType: string;
  seoTitle: string; // Strictly < 60 characters
  metaDescription: string; // Strictly < 155 characters
  eyebrow: string;
  h1: string;
  heroSummary: string;
  whoItIsForTitle: string;
  whoItIsFor: string[];
  problemTitle: string;
  problemDescription: string;
  whatsIncluded: string[];
  processSteps: ProcessStep[];
  timelineNote: string;
  timelineTodo: string;
  relatedProjectSlugs: string[];
  faqs: FaqItem[];
  ctaHeading: string;
  ctaCopy: string;
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "wordpress-development",
    path: "/services/wordpress-development",
    navLabel: "WordPress Development",
    serviceType: "WordPress Website Development",
    seoTitle: "WordPress Developer in Madurai | Nivas Kumar",
    metaDescription:
      "Hire Nivas Kumar, a WordPress developer in Madurai, for responsive websites, Elementor Pro builds, theme customization, hosting setup and ongoing support.",
    eyebrow: "WordPress Developer in Madurai",
    h1: "WordPress Developer in Madurai for Business & Agency Websites",
    heroSummary:
      "Custom-structured WordPress websites and Elementor Pro builds engineered for clear messaging, easy content editing, and reliable live hosting.",
    whoItIsForTitle: "Who this WordPress service is built for",
    whoItIsFor: [
      "Local businesses in Madurai and across Tamil Nadu needing a credible digital presence.",
      "Schools, coaching academies, and service providers that update pages, notices, or packages frequently.",
      "Agencies looking for white-label WordPress & Elementor Pro development support on remote projects.",
      "Founders migrating from outdated static HTML or slow template builders to manageable WordPress sites.",
    ],
    problemTitle: "Why off-the-shelf themes slow businesses down",
    problemDescription:
      "Bloated demo imports, unoptimized page builders, and fragile plugin stacks often leave small business websites looking generic, breaking on mobile screens, and difficult to edit safely. A structured WordPress setup keeps templates clean, modular, and maintainable.",
    whatsIncluded: [
      "Custom WordPress setup and theme configuration tailored to your brand layout",
      "Elementor Pro modular sections so your team can edit text and images safely",
      "Custom post types or structured pages for services, courses, and enquiry landing pages",
      "Contact forms with spam protection (reCAPTCHA / honeypot) and email notifications",
      "Hosting, SSL certificate, and DNS configuration from staging through live launch",
      "Cross-browser and mobile device testing before deployment",
    ],
    processSteps: [
      {
        step: "01",
        title: "Requirements & Site Structure",
        description:
          "Review your pages, audience, content outline, and reference designs to plan clean WordPress templates and navigation.",
      },
      {
        step: "02",
        title: "Design Conversion in Elementor Pro / WordPress",
        description:
          "Build pixel-accurate responsive sections with consistent spacing, typography, and reusable global styles.",
      },
      {
        step: "03",
        title: "Forms, Plugins & Integrations",
        description:
          "Connect lightweight essential plugins, enquiry workflows, and analytics tracking without bloating the backend.",
      },
      {
        step: "04",
        title: "QA Testing, SSL & Go-Live",
        description:
          "Test desktop, tablet, and mobile layouts across browsers, verify DNS and SSL, and push cleanly to production.",
      },
    ],
    timelineNote:
      "Project timelines vary based on the number of unique page layouts, custom integrations, and content readiness.",
    timelineTodo:
      "[TODO: Confirm standard delivery timeframes by package size (e.g., landing page vs. multi-page business website).]",
    relatedProjectSlugs: [
      "shreetourschennai",
      "brainbreakers",
      "railwayschoolmadurai",
    ],
    faqs: [
      {
        id: "wp-madurai-editable",
        question: "Will I be able to edit text and photos after launch?",
        answer:
          "Yes. I structure pages with clean Elementor Pro global styles and standard WordPress editors so your team can update content without touching code.",
      },
      {
        id: "wp-madurai-hosting",
        question: "Do you handle domain, hosting, and SSL setup too?",
        answer:
          "Yes. I handle end-to-end deployment including hosting environment setup, DNS records, and HTTPS/SSL configuration.",
      },
      {
        id: "wp-madurai-custom",
        question: "Do you use custom code when plugins are not enough?",
        answer:
          "Yes. When a layout or workflow needs custom styling or behavior, I write clean HTML, CSS, JavaScript, and PHP rather than stacking heavy plugins.",
      },
      {
        id: "wp-madurai-remote",
        question: "Do you work remotely outside Madurai?",
        answer:
          "Yes. While based in Madurai, Tamil Nadu, I work remotely with agencies and businesses across India.",
      },
    ],
    ctaHeading: "Need a WordPress developer in Madurai?",
    ctaCopy:
      "Share your site goals, page count, and reference links to plan a clean, maintainable WordPress build.",
  },
  {
    slug: "woocommerce-development",
    path: "/services/woocommerce-development",
    navLabel: "WooCommerce Stores",
    serviceType: "WooCommerce eCommerce Development",
    seoTitle: "eCommerce Website Developer Madurai | WooCommerce",
    metaDescription:
      "WooCommerce & eCommerce website developer in Madurai building online stores with product catalogs, payment gateways, shipping and smooth checkout flows.",
    eyebrow: "eCommerce Website Developer Madurai",
    h1: "WooCommerce & eCommerce Website Developer in Madurai",
    heroSummary:
      "Practical WooCommerce online stores designed for intuitive product discovery, Indian payment gateway checkout, and manageable order workflows.",
    whoItIsForTitle: "Who WooCommerce development is built for",
    whoItIsFor: [
      "Retailers in Madurai and Tamil Nadu moving physical catalogs online with direct order management.",
      "D2C and niche consumer brands launching streamlined single-category or multi-category stores.",
      "Existing WordPress business sites adding paid bookings, digital products, or physical merchandise.",
      "Store owners replacing clunky manual WhatsApp-only ordering with structured cart and checkout flows.",
    ],
    problemTitle: "Where online stores lose mobile buyers",
    problemDescription:
      "Slow category pages, confusing product filters, broken payment callbacks, and multi-step mobile checkouts cause visitors to abandon carts before paying. Clean store architecture prioritizes fast browsing, transparent pricing, and tested payment flows.",
    whatsIncluded: [
      "Complete WooCommerce installation, shop templates, and category hierarchy",
      "Simple and variable product catalog setup (sizes, colors, SKUs, stock rules)",
      "Indian and international payment gateway integration and checkout testing",
      "Shipping zones, tax rules, and automated order confirmation emails",
      "Mobile-friendly cart drawer and streamlined checkout layout",
      "GA4 & Meta Pixel eCommerce event tracking foundation (GTM ready)",
    ],
    processSteps: [
      {
        step: "01",
        title: "Catalog & Checkout Mapping",
        description:
          "Organize product attributes, shipping rules, tax preferences, and preferred payment gateways before building.",
      },
      {
        step: "02",
        title: "Storefront & Product Page UI",
        description:
          "Build responsive shop archives, clean product detail templates, and clear add-to-cart flows using Elementor Pro and custom CSS.",
      },
      {
        step: "03",
        title: "Payments, Shipping & Emails",
        description:
          "Configure checkout fields, sandbox payment testing, and transactional order notifications.",
      },
      {
        step: "04",
        title: "Pre-Launch Checkout & Mobile QA",
        description:
          "Verify test transactions, cart calculations, and store performance across mobile devices before going live.",
      },
    ],
    timelineNote:
      "Store timelines depend on catalog volume, variable product complexity, and payment gateway approval status.",
    timelineTodo:
      "[TODO: Confirm typical WooCommerce delivery timeframe once catalog/payment requirements are scoped.]",
    relatedProjectSlugs: [
      "shreetourschennai",
      "brainbreakers",
      "yugaviacademy",
    ],
    faqs: [
      {
        id: "woo-payment-gateways",
        question: "Which payment gateways can you integrate in WooCommerce?",
        answer:
          "I configure widely used WordPress/WooCommerce-supported payment gateways with full sandbox checkout testing before launch.",
      },
      {
        id: "woo-manage-orders",
        question: "Can I add products and manage stock myself?",
        answer:
          "Yes. WooCommerce gives you an intuitive WordPress dashboard to update prices, stock status, discounts, and order fulfillment.",
      },
      {
        id: "woo-speed",
        question: "Will WooCommerce make my website slow?",
        answer:
          "Stores stay responsive when unnecessary scripts are trimmed, images are compressed in WebP/AVIF, and caching rules exclude cart/checkout dynamically.",
      },
      {
        id: "woo-tracking",
        question: "Can you set up conversion tracking for ads?",
        answer:
          "Yes. I configure Google Analytics, Google Tag Manager, and Meta Pixel so store visits and key funnel actions are tracked cleanly.",
      },
    ],
    ctaHeading: "Planning an online store in Madurai or across India?",
    ctaCopy:
      "Tell me about your product count, payment gateway preference, and store goals to get started.",
  },
  {
    slug: "responsive-web-design",
    path: "/services/responsive-web-design",
    navLabel: "Responsive Web Design",
    serviceType: "Responsive Web Design & UI Implementation",
    seoTitle: "Website Designer in Madurai | Responsive Web Design",
    metaDescription:
      "Mobile-first website designer in Madurai converting Figma and UI concepts into fast, responsive WordPress, Elementor Pro, React and Bootstrap layouts.",
    eyebrow: "Website Designer in Madurai",
    h1: "Responsive Website Designer in Madurai for Mobile & Desktop",
    heroSummary:
      "Pixel-accurate, mobile-first web layouts that adapt cleanly across smartphones, tablets, laptops, and large monitors without horizontal overflow or broken spacing.",
    whoItIsForTitle: "Who responsive web design is built for",
    whoItIsFor: [
      "UI/UX designers and agencies needing faithful code conversion from Figma or Adobe XD mockups.",
      "Businesses whose existing websites look cramped, unreadable, or misaligned on smartphones.",
      "Educational institutions and service brands targeting mobile-heavy local audiences in Tamil Nadu.",
      "Founders launching modern React, Bootstrap 5, or WordPress landing pages.",
    ],
    problemTitle: "Most local traffic visits on mobile first",
    problemDescription:
      "Websites designed solely on a desktop monitor often suffer from tiny tap targets, clipped hero headings, overlapping cards, and slow horizontal scrolling on phones. Clean responsive engineering treats mobile and desktop breakpoints as first-class layouts.",
    whatsIncluded: [
      "Pixel-perfect implementation in HTML5, CSS3, Bootstrap 5, React, or Elementor Pro",
      "Fluid grid and typography scaling from 320px phones up to wide desktop monitors",
      "Accessible navigation drawers, touch-friendly buttons, and readable contrast ratios",
      "Semantic HTML structure (`header`, `nav`, `main`, `section`, `footer`) for usability and SEO",
      "Cross-browser QA across Chrome, Edge, Safari, and mobile viewports",
    ],
    processSteps: [
      {
        step: "01",
        title: "Design & Breakpoint Audit",
        description:
          "Review UI files or existing pages to plan grid behavior, font scales, and spacing across phone, tablet, and desktop breakpoints.",
      },
      {
        step: "02",
        title: "Semantic Component Build",
        description:
          "Implement clean, reusable layout sections with accessible markup, logical heading hierarchy, and crisp hover/focus states.",
      },
      {
        step: "03",
        title: "Responsive Stress Testing",
        description:
          "Check real viewports (360px, 390px, 768px, 1024px, 1440px) for text wrapping, card alignment, and zero overflow.",
      },
      {
        step: "04",
        title: "Handoff or Deployment",
        description:
          "Deliver clean source code or publish directly to your WordPress or Vercel hosting environment.",
      },
    ],
    timelineNote:
      "Delivery depends on how many distinct templates or interactive sections your design includes.",
    timelineTodo:
      "[TODO: Confirm turnaround estimates for single landing pages vs. multi-page responsive conversions.]",
    relatedProjectSlugs: [
      "mannainarayanasamymatrichrsecschool",
      "bhaarathvidhyabhavan",
      "railwayschoolmadurai",
    ],
    faqs: [
      {
        id: "rwd-figma",
        question: "Can you convert an existing Figma or design mockup into a live site?",
        answer:
          "Yes. With 2+ years of agency experience converting designer handoffs, I build pixel-accurate layouts in Elementor Pro, Bootstrap 5, or React.",
      },
      {
        id: "rwd-redesign",
        question: "Can you fix mobile layout issues on an already live site?",
        answer:
          "Yes. I can audit broken CSS, overflow, and mobile header/card alignment on existing WordPress or front-end sites without rebuilding everything from scratch.",
      },
      {
        id: "rwd-accessibility",
        question: "Do you follow accessibility and semantic HTML basics?",
        answer:
          "Yes. I keep proper heading order, button/link focus visibility, color contrast, and descriptive image alt text across layouts.",
      },
      {
        id: "rwd-browsers",
        question: "Which screen sizes do you test before handover?",
        answer:
          "I test small mobile phones, tablets, laptops, and full HD desktop widths to ensure zero horizontal scroll or clipped controls.",
      },
    ],
    ctaHeading: "Want a responsive website designed cleanly for every screen?",
    ctaCopy:
      "Send your Figma link or existing URL and I'll review the responsive structure and next steps.",
  },
  {
    slug: "speed-optimization",
    path: "/services/speed-optimization",
    navLabel: "Speed Optimization",
    serviceType: "WordPress Speed Optimization & Core Web Vitals",
    seoTitle: "WordPress Speed Optimization & Core Web Vitals",
    metaDescription:
      "WordPress speed optimization in Madurai to improve Core Web Vitals, PageSpeed scores, image compression, caching, and CSS/JavaScript loading performance.",
    eyebrow: "WordPress Speed Optimization",
    h1: "WordPress Speed Optimization & Core Web Vitals Tuning",
    heroSummary:
      "Practical bottleneck cleanup to reduce bloated scripts, heavy hero images, and layout shifts so your WordPress site feels crisp on real mobile connections.",
    whoItIsForTitle: "Who WordPress speed optimization helps most",
    whoItIsFor: [
      "Elementor and WooCommerce sites scoring poorly on mobile PageSpeed Insights.",
      "Businesses losing paid ad clicks because landing pages take too long to paint on 4G connections.",
      "WordPress sites with dozens of overlapping plugins, uncompressed PNG/JPEG banners, and render-blocking CSS.",
      "Site owners preparing for Google Search Console Core Web Vitals improvements.",
    ],
    problemTitle: "Why slow WordPress sites hurt both conversions and SEO",
    problemDescription:
      "Every extra megabyte of unresized hero photography, unused JavaScript, and late-loading web font delays Largest Contentful Paint (LCP) and triggers frustrating layout jumps (CLS). Fixing root asset and rendering bottlenecks improves real user speed cleanly.",
    whatsIncluded: [
      "PageSpeed Insights & Chrome DevTools waterfall diagnosis (LCP, INP/TBT, CLS)",
      "Image resizing, WebP/AVIF conversion, and eager/lazy loading alignment",
      "CSS & JavaScript minification, deferring non-critical scripts, and plugin bloat audit",
      "Page caching, browser cache lifetime headers, and asset delivery tuning",
      "Font loading optimization (`font-display: swap`) and layout dimension stabilization to minimize CLS",
    ],
    processSteps: [
      {
        step: "01",
        title: "Baseline Performance Audit",
        description:
          "Capture mobile and desktop PageSpeed baselines and identify exact LCP elements, render blockers, and heavy plugins.",
      },
      {
        step: "02",
        title: "Backup & Asset Cleanup",
        description:
          "Safely back up the live site, optimize oversized media to WebP/AVIF, and strip redundant assets.",
      },
      {
        step: "03",
        title: "Caching, Script & CSS Tuning",
        description:
          "Configure caching safely around forms/checkout and defer non-critical scripts without breaking visual features.",
      },
      {
        step: "04",
        title: "Before/After Verification",
        description:
          "Test interactive functionality (forms, menus, sliders, checkout) and document post-optimization Lab metrics.",
      },
    ],
    timelineNote:
      "Optimization timelines depend on theme complexity, hosting limitations, and total plugin count.",
    timelineTodo:
      "[TODO: Add standard audit & optimization turnaround window once hosting/theme setup is reviewed.]",
    relatedProjectSlugs: [
      "bhaarathvidhyabhavan",
      "shreetourschennai",
      "brainbreakers",
    ],
    faqs: [
      {
        id: "speed-guarantee",
        question: "Do you guarantee a specific PageSpeed 100/100 score?",
        answer:
          "No honest developer can guarantee a fixed score without inspecting hosting TTFB and third-party scripts (such as chat widgets or heavy ad tags), though focused cleanup consistently removes real bottlenecks.",
      },
      {
        id: "speed-elementor",
        question: "Can Elementor websites still load fast?",
        answer:
          "Yes, when unused Elementor widgets/scripts are minimized, images are properly sized in WebP, and server caching is configured properly.",
      },
      {
        id: "speed-breakage",
        question: "Will aggressive optimization break my sliders or forms?",
        answer:
          "No. I exclude interactive checkout/form scripts from unsafe delays and test every page workflow after applying changes.",
      },
      {
        id: "speed-hosting",
        question: "What if my slow speed comes from shared hosting?",
        answer:
          "If server response time (TTFB) is the primary bottleneck, I will point that out clearly with practical DNS, CDN, or hosting recommendations.",
      },
    ],
    ctaHeading: "Want faster load times on your WordPress site?",
    ctaCopy:
      "Share your website URL and I'll inspect the main LCP, render-blocking, and script bottlenecks with you.",
  },
  {
    slug: "seo",
    path: "/services/seo",
    navLabel: "On-Page & Technical SEO",
    serviceType: "On-Page & Technical SEO Services",
    seoTitle: "On-Page & Technical SEO Freelancer | Nivas Kumar",
    metaDescription:
      "On-page and technical SEO freelancer in Madurai setting up headings, metadata, schema markup, sitemaps, GA4, Google Tag Manager and Meta Pixel tracking.",
    eyebrow: "On-Page & Technical SEO Freelancer",
    h1: "On-Page & Technical SEO Freelancer for Business Websites",
    heroSummary:
      "Clean crawlability, structured metadata, JSON-LD schema, heading hierarchy, and accurate analytics setup so search engines understand and index your site clearly.",
    whoItIsForTitle: "Who technical & on-page SEO is built for",
    whoItIsFor: [
      "New WordPress or Next.js websites launching without titles, canonicals, sitemaps, or schema.",
      "Madurai and Tamil Nadu service businesses wanting clean local keyword structure without spam.",
      "Marketing teams needing Google Analytics 4, Google Tag Manager, and Meta Pixel wired accurately.",
      "Website owners troubleshooting Google Search Console indexing, canonical, or sitemap warnings.",
    ],
    problemTitle: "Great designs still go unseen without technical SEO",
    problemDescription:
      "Missing H1 structure, duplicate metadata across URLs, broken `#` links, unindexed sitemaps, and absent analytics prevent businesses from knowing who visits or ranking for their core services. Technical SEO ensures the foundation is search-engine ready.",
    whatsIncluded: [
      "Unique title tag, meta description, Open Graph, and canonical URL setup",
      "Heading hierarchy cleanup (single H1, logical H2/H3 outline) and descriptive internal linking",
      "Accurate JSON-LD schema markup (`Person`, `Service`, `ProfessionalService`, `BreadcrumbList`, `FAQPage`)",
      "Valid XML `sitemap.xml`, clean `robots.txt`, and Google Search Console submission readiness",
      "Google Analytics 4 (GA4), Google Tag Manager, and Meta Pixel integration",
      "Descriptive image alt attributes without keyword stuffing",
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical Crawl & On-Page Audit",
        description:
          "Inspect rendered HTML, canonicals, headings, image alts, internal links, sitemap, and robots directives.",
      },
      {
        step: "02",
        title: "Metadata & Schema Implementation",
        description:
          "Apply accurate page-level metadata, canonical tags, and validated Schema.org JSON-LD matching visible page content.",
      },
      {
        step: "03",
        title: "On-Page Content & Link Structure",
        description:
          "Refine page headings, breadcrumbs, descriptive anchor text, and clean navigation routes.",
      },
      {
        step: "04",
        title: "Analytics & Search Console Check",
        description:
          "Configure GA4/GTM tracking and verify sitemap and live URL crawl readiness.",
      },
    ],
    timelineNote:
      "Foundation setup scope varies depending on total page count and whether analytics tags are already in place.",
    timelineTodo:
      "[TODO: Confirm fixed audit/setup duration packages based on page count.]",
    relatedProjectSlugs: [
      "yugaviacademy",
      "shreetourschennai",
      "railwayschoolmadurai",
    ],
    faqs: [
      {
        id: "seo-rankings-guarantee",
        question: "Do you guarantee #1 Google rankings?",
        answer:
          "No ethical SEO practitioner guarantees #1 rankings because search algorithms depend on competition, domain history, and off-page signals. I build clean technical and on-page foundations aligned with Google's documented guidelines.",
      },
      {
        id: "seo-wordpress-nextjs",
        question: "Do you work on both WordPress and Next.js websites?",
        answer:
          "Yes. I implement WordPress SEO setups (including metadata, clean URLs, and schema) as well as Next.js App Router Metadata API, dynamic sitemaps, and JSON-LD.",
      },
      {
        id: "seo-analytics",
        question: "Does this include GA4 and Google Tag Manager setup?",
        answer:
          "Yes. Configuring Google Analytics, GTM, and Meta Pixel is part of my agency experience so you can measure traffic and form leads cleanly.",
      },
      {
        id: "seo-schema",
        question: "Why add Schema markup if my page copy is already clear?",
        answer:
          "Structured data gives search engines unambiguous machine-readable context about your services, location, breadcrumbs, and page entities.",
      },
    ],
    ctaHeading: "Need an on-page and technical SEO freelancer?",
    ctaCopy:
      "Share your site link and I'll review your current metadata, indexing setup, and tracking readiness.",
  },
];

export const SERVICES_OVERVIEW_PAGE = {
  seoTitle: "Web & WordPress Services in Madurai | Nivas Kumar",
  metaDescription:
    "Explore WordPress development, WooCommerce stores, responsive design, speed optimization, and technical SEO services in Madurai and remotely across India.",
  eyebrow: "Services",
  h1: "WordPress, eCommerce & Web Development Services",
  intro:
    "Dedicated services focused on building fast, manageable, and search-ready websites for businesses in Madurai, Tamil Nadu, and remote clients across India.",
};

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((item) => item.slug === slug);
}

export function createServicePageMetadata(slug: ServiceSlug): Metadata {
  const service = SERVICE_PAGES.find((item) => item.slug === slug);
  if (!service) {
    return {};
  }
  return createPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: service.path,
  });
}
