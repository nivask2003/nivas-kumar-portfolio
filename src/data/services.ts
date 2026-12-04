export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "wordpress" | "responsive" | "ecommerce" | "speed";
}

export const SERVICES_HEADER = {
  eyebrow: "Services",
  heading: "What I Can Do For You",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "wordpress-development",
    title: "WordPress Development",
    description:
      "Custom WordPress themes, Elementor Pro builds, and seamless third-party plugin & API integrations.",
    icon: "wordpress",
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    description:
      "Mobile-first, pixel-perfect layouts tested thoroughly across browsers and screen sizes.",
    icon: "responsive",
  },
  {
    id: "woocommerce-ecommerce",
    title: "WooCommerce & eCommerce",
    description:
      "End-to-end store setup with product catalogs, payment gateways, and conversion-ready checkout flows.",
    icon: "ecommerce",
  },
  {
    id: "speed-seo-optimization",
    title: "Speed & SEO Optimization",
    description:
      "Core Web Vitals tuning, PageSpeed gains, caching, image/asset compression, and on-page SEO.",
    icon: "speed",
  },
];
