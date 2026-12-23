import type { ServiceSlug } from "./servicePages";

export type BlogCategory =
  | "WordPress"
  | "Speed & Performance"
  | "Technical SEO"
  | "WooCommerce"
  | "Analytics & Tracking";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeTip?: {
    label: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  featured?: boolean;
  featuredImage: string;
  featuredImageAlt: string;
  accentColor: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceSlug: ServiceSlug;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "WordPress",
  "Speed & Performance",
  "Technical SEO",
  "WooCommerce",
  "Analytics & Tracking",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "wordpress-core-web-vitals-checklist-elementor",
    title: "WordPress Core Web Vitals Checklist for Elementor Pro Sites",
    seoTitle: "WordPress Core Web Vitals Checklist | Nivas Kumar",
    seoDescription:
      "Practical Core Web Vitals checklist for Elementor Pro WordPress websites covering LCP images, unused CSS/JS reduction, fonts, and caching.",
    excerpt:
      "How to turn heavy Elementor Pro business websites into fast, mobile-first builds without breaking layouts or animations.",
    category: "Speed & Performance",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-18",
    readTime: "6 min read",
    featured: true,
    featuredImage: "/blog/wordpress-core-web-vitals-checklist-elementor.webp",
    featuredImageAlt:
      "WordPress Core Web Vitals Checklist for Elementor Pro Sites editorial cover illustration",
    accentColor: "#FF6B1A",
    tags: ["WordPress", "Elementor Pro", "Core Web Vitals", "LCP"],
    keyTakeaways: [
      "Audit plugin overhead and disable unused Elementor experiments/widgets first.",
      "Preload only the above-the-fold hero image and exclude it from lazy loading.",
      "Reserve explicit width/height attributes on media to keep CLS at 0.",
      "Defer non-critical tracking scripts like GTM or chat widgets off the initial thread.",
    ],
    sections: [
      {
        id: "hero-lcp-optimization",
        heading: "1. Protect Above-the-Fold LCP Before Anything Else",
        paragraphs: [
          "Most WordPress mobile speed scores drop because the hero banner or heading relies on a heavy unoptimized image, lazy-loaded background CSS, or an entrance animation that hides text until JavaScript finishes booting.",
          "Convert hero visuals to WebP or AVIF, size them to match actual viewport dimensions, and never mark the hero image with loading=\"lazy\". Instead, keep it eagerly loaded with fetchpriority=\"high\".",
        ],
        bullets: [
          "Avoid full-screen slider plugins above the fold when a single clear hero block converts better.",
          "Avoid CSS blur-in or opacity: 0 delays on mobile headline and intro copy.",
          "Use system font stacks or self-hosted/swap font loading so text paints cleanly.",
        ],
      },
      {
        id: "trim-elementor-dom",
        heading: "2. Flatten Nested Containers to Cut DOM Bloat",
        paragraphs: [
          "Legacy Elementor sections and inner columns wrap simple cards in dozens of extra div elements, increasing style recalculation time and main-thread layout work on mid-range mobile devices.",
          "Use Elementor Flexbox Containers cleanly with shallow nesting and disable legacy widget styles you do not actively render on public pages.",
        ],
        bullets: [
          "Keep page DOM element counts lean instead of stacking hidden mobile/desktop duplicates.",
          "Replace heavy icon libraries with crisp inline SVGs where only a few icons are needed.",
          "Audit active plugins quarterly and remove overlap between form, SEO, and slider add-ons.",
        ],
      },
      {
        id: "defer-third-party-scripts",
        heading: "3. Defer Analytics, Chat Widgets & ReCAPTCHA Scripts",
        paragraphs: [
          "Even when WordPress PHP caching is tuned, loading Google Tag Manager, Meta Pixel, and chat widgets right during hydration pushes Total Blocking Time (TBT) up on mobile.",
          "Trigger non-essential third-party tags after page load idle time or on first user scroll/tap so visitors still get tracked reliably without stalling first interaction.",
        ],
        codeTip: {
          label: "WordPress / Web Deferral Pattern",
          snippet:
            "// Load non-critical scripts after first interaction or idle callback\n['pointerdown', 'keydown', 'scroll'].forEach((evt) =>\n  window.addEventListener(evt, loadAnalyticsOnce, { once: true, passive: true })\n);",
        },
      },
    ],
    relatedServiceSlug: "speed-optimization",
  },
  {
    slug: "technical-seo-checklist-business-websites-india",
    title: "On-Page & Technical SEO Essentials Before Launching a Business Website",
    seoTitle: "Technical SEO Pre-Launch Checklist | Nivas Kumar",
    seoDescription:
      "Pre-launch on-page and technical SEO checklist covering heading hierarchy, canonical URLs, XML sitemaps, robots.txt, and JSON-LD schema.",
    excerpt:
      "A structured technical SEO checklist I run across local business, education, and travel websites before pushing DNS live.",
    category: "Technical SEO",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-16",
    readTime: "6 min read",
    featuredImage: "/blog/technical-seo-checklist-business-websites-india.webp",
    featuredImageAlt:
      "On-Page and Technical SEO Essentials Before Launching a Business Website cover illustration",
    accentColor: "#34D399",
    tags: ["Technical SEO", "Schema.org", "Canonical URLs", "Search Console"],
    keyTakeaways: [
      "Every indexable page needs one clear H1, unique title (< 60 chars), and meta description (< 155 chars).",
      "Keep canonical URLs, XML sitemap entries, and internal links pointing to the exact same HTTPS host.",
      "Validate JSON-LD property domains — never place Service-only properties directly on LocalBusiness.",
      "Add clean llms.txt alongside robots.txt and sitemap.xml for modern search and AI crawlers.",
    ],
    sections: [
      {
        id: "crawl-and-canonicals",
        heading: "1. Align Canonicals, Robots, and Sitemaps",
        paragraphs: [
          "During staging-to-production launches, sites frequently leak noindex headers, www vs non-www mismatches, or staging links inside sitemap.xml.",
          "Before announcing launch, check your live robots.txt directive, confirm XML sitemap URLs match canonical URLs character-for-character, and verify every service or project route has clean descriptive anchor links.",
        ],
        bullets: [
          "Confirm only production HTTPS domain URLs appear in sitemap.xml.",
          "Set X-Robots / robots index, follow on public pages and noindex on utility/offline routes.",
          "Give every image meaningful alt text and consistent dimensions.",
        ],
      },
      {
        id: "json-ld-accuracy",
        heading: "2. Keep JSON-LD Structured Data Strictly Spec-Compliant",
        paragraphs: [
          "Structured data errors often slip in silently when properties from @type: Service are placed directly onto @type: ProfessionalService or LocalBusiness.",
          "Instead, group offered services inside hasOfferCatalog using OfferCatalog and Offer items, keep email fields as plain email strings, and match every schema claim strictly to visible page content.",
        ],
      },
      {
        id: "internal-linking-intent",
        heading: "3. Map One Clear Search Intent Per Route",
        paragraphs: [
          "Rather than stuffing every keyword onto a single homepage, split distinct offerings into focused landing pages — such as separate WordPress, WooCommerce, Speed Optimization, and Technical SEO pages linked with descriptive internal anchors.",
        ],
      },
    ],
    relatedServiceSlug: "seo",
  },
  {
    slug: "woocommerce-checkout-optimization-indian-stores",
    title: "WooCommerce Product & Checkout Setup Best Practices for Small Businesses",
    seoTitle: "WooCommerce Checkout Setup Guide | Nivas Kumar",
    seoDescription:
      "Practical WooCommerce guide covering product architecture, payment gateway testing, mobile cart UX, and clean checkout conversions.",
    excerpt:
      "How to structure WooCommerce catalogs, shipping zones, and Indian payment gateways for smooth smartphone checkouts.",
    category: "WooCommerce",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-12",
    readTime: "5 min read",
    featuredImage: "/blog/woocommerce-checkout-optimization-indian-stores.webp",
    featuredImageAlt:
      "WooCommerce Product and Checkout Setup Best Practices cover illustration",
    accentColor: "#38BDF8",
    tags: ["WooCommerce", "WordPress", "eCommerce", "Checkout UX"],
    keyTakeaways: [
      "Keep checkout fields minimal — every extra required field drops mobile completion.",
      "Never serve cached pages to cart, checkout, or my-account endpoints.",
      "Test real sandbox + live micro-transactions across UPI, cards, and COD before launch.",
    ],
    sections: [
      {
        id: "catalog-and-variants",
        heading: "1. Keep Product Variations and Media Lightweight",
        paragraphs: [
          "High-resolution multi-megabyte gallery images and dozens of bloated variation add-on plugins turn mobile product pages sluggish quickly.",
          "Standardize product thumbnail aspect ratios, compress gallery assets cleanly, and organize categories around how buyers actually browse on small screens.",
        ],
      },
      {
        id: "checkout-cache-exclusions",
        heading: "2. Configure Cache Exclusions for Dynamic Cart & Checkout",
        paragraphs: [
          "Page caching speeds up product browsing, yet caching /cart/, /checkout/, or /my-account/ breaks sessions and causes stale cart counts.",
          "Always exclude dynamic WooCommerce endpoints and payment webhook callbacks from full-page HTML caching and CDN aggressive HTML cache rules.",
        ],
        bullets: [
          "Exclude woocommerce_cart_hash and wp_woocommerce_session_ cookies safely.",
          "Use clear error messages and inline validation with 16px+ mobile inputs to stop iOS zoom.",
          "Verify order confirmation emails and transactional SMTP / Resend delivery logs.",
        ],
      },
    ],
    relatedServiceSlug: "woocommerce-development",
  },
  {
    slug: "elementor-pro-responsive-layout-mistakes-to-avoid",
    title: "5 Responsive Design Mistakes in Elementor Pro (And Mobile Fixes)",
    seoTitle: "5 Elementor Responsive Design Fixes | Nivas Kumar",
    seoDescription:
      "Fix the 5 most common Elementor Pro responsive design bugs on 320px to 430px phones: horizontal overflow, cramped buttons, and unreadable spacing.",
    excerpt:
      "Catch and prevent horizontal overflow, cropped typography, and cramped mobile touch targets across 320px to 430px smartphones.",
    category: "WordPress",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-09",
    readTime: "5 min read",
    featuredImage: "/blog/elementor-pro-responsive-layout-mistakes-to-avoid.webp",
    featuredImageAlt:
      "5 Responsive Design Mistakes in Elementor Pro editorial cover illustration",
    accentColor: "#FBBF24",
    tags: ["Elementor Pro", "Responsive UI", "Mobile UX", "CSS"],
    keyTakeaways: [
      "Always verify layouts at 320px and 390px widths — not just DevTools default 412px.",
      "Replace negative horizontal margins and fixed pixel widths with flexible grid/flex gaps.",
      "Keep all interactive buttons and links at least 44px high with clear tap spacing.",
    ],
    sections: [
      {
        id: "horizontal-overflow",
        heading: "1. Fixed Pixel Widths & Negative Margins",
        paragraphs: [
          "Setting fixed 400px card widths or decorative absolute badges outside container bounds silently triggers horizontal page scrolling on 320px–375px phones.",
          "Constrain containers with max-w-full / responsive CSS clamp() typography and use overflow-x-clip cleanly where decorative background glows extend past container padding.",
        ],
      },
      {
        id: "touch-targets-and-inputs",
        heading: "2. Undersized Touch Targets and 14px Form Inputs",
        paragraphs: [
          "Desktop 13px–14px input text triggers automatic viewport zooming on iOS Safari when tapped, and tightly stacked icon links cause mis-taps on touchscreens.",
          "Use 16px input font sizing on mobile viewports, enforce >= 44px clickable targets, and stack two-column desktop forms cleanly into single columns below 768px.",
        ],
      },
    ],
    relatedServiceSlug: "responsive-web-design",
  },
  {
    slug: "ga4-gtm-meta-pixel-tracking-setup-wordpress",
    title: "Clean GA4, Google Tag Manager & Meta Pixel Setup Without Slowing WordPress",
    seoTitle: "GA4, GTM & Meta Pixel Setup Guide | Nivas Kumar",
    seoDescription:
      "Set up Google Analytics 4, Google Tag Manager, and Meta Pixel on WordPress cleanly with CSP support, event verification, and zero bloat.",
    excerpt:
      "How to deploy conversion tracking cleanly via GTM, verify lead form & WhatsApp click events, and preserve Core Web Vitals.",
    category: "Analytics & Tracking",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-21",
    readTime: "5 min read",
    featuredImage: "/blog/ga4-gtm-meta-pixel-tracking-setup-wordpress.webp",
    featuredImageAlt:
      "Clean GA4, Google Tag Manager and Meta Pixel Setup cover illustration",
    accentColor: "#A78BFA",
    tags: ["GA4", "GTM", "Meta Pixel", "WordPress"],
    keyTakeaways: [
      "Load GA4 and Meta Pixel through one GTM container instead of stacking multiple tracking plugins.",
      "Track high-intent conversions: contact form submits, WhatsApp taps, and phone click links.",
      "Update Content-Security-Policy (CSP) script-src, img-src, and connect-src so tags are never blocked.",
    ],
    sections: [
      {
        id: "single-gtm-container",
        heading: "1. Consolidate Tags Inside Google Tag Manager",
        paragraphs: [
          "Installing separate WordPress plugins for GA4, Meta Pixel, Search Console verification, and chat tracking adds redundant PHP queries and duplicate script requests.",
          "Using one GTM container keeps event triggers structured in a single place and lets you fire tags reliably once forms validate or WhatsApp/phone CTAs are clicked.",
        ],
      },
      {
        id: "csp-and-verification",
        heading: "2. Align CSP Headers & Verify Events Before Launch",
        paragraphs: [
          "Strict security headers can silently block tracking requests if www.googletagmanager.com or *.google-analytics.com are omitted from Content-Security-Policy.",
          "Always check your browser DevTools network tab and GTM Preview / GA4 DebugView after deploying security headers to confirm zero blocked hits.",
        ],
      },
    ],
    relatedServiceSlug: "seo",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
