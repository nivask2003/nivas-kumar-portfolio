export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "wordpress" | "elementor" | "ecommerce" | "speed" | "seo" | "analytics";
}

export const SERVICES_HEADER = {
  eyebrow: "Services",
  heading: "WordPress Website Development Services",
  subtitle:
    "Practical website development services for small businesses, schools, agencies, and growing brands in Madurai, Tamil Nadu, and remotely across India.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "wordpress-development",
    title: "WordPress Website Development",
    description:
      "Custom WordPress business websites, company portals, school sites, and landing pages with clean navigation and responsive layouts.",
    icon: "wordpress",
  },
  {
    id: "elementor-design",
    title: "Elementor Website Design",
    description:
      "Customizable WordPress pages built with Elementor Pro, turning design concepts into reusable, mobile-ready sections.",
    icon: "elementor",
  },
  {
    id: "woocommerce-ecommerce",
    title: "WooCommerce Development",
    description:
      "Complete online stores with product catalog setup, shopping carts, payment gateway integrations, and smooth checkout flows.",
    icon: "ecommerce",
  },
  {
    id: "speed-optimization",
    title: "Website Speed Optimization",
    description:
      "Core Web Vitals improvements, image and asset optimization, and caching setup for faster mobile and desktop load times.",
    icon: "speed",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    description:
      "Search-friendly heading structure, metadata optimization, descriptive image alt text, schema, and clean internal linking.",
    icon: "seo",
  },
  {
    id: "analytics-tracking",
    title: "Analytics & Tracking",
    description:
      "Google Analytics 4 (GA4), Google Tag Manager, and Meta Pixel integration to measure traffic and enquiry conversions.",
    icon: "analytics",
  },
];
