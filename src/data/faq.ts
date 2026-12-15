export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_HEADER = {
  eyebrow: "FAQ",
  heading: "Frequently Asked Questions About My Services",
  subtitle:
    "Answers to common questions about WordPress website development, WooCommerce stores, pricing, and remote projects in Madurai and across India.",
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "wordpress-developer-madurai",
    question: "Are you a WordPress developer in Madurai?",
    answer:
      "Yes. I'm Nivas Kumar S, a WordPress and Web Developer based in Madurai, Tamil Nadu. I build responsive business websites, eCommerce stores, and custom WordPress solutions for clients in Madurai and across India.",
  },
  {
    id: "wordpress-development-services",
    question: "What WordPress development services do you offer?",
    answer:
      "I offer WordPress website development, Elementor Pro customization, WooCommerce development, responsive design, website speed optimization, on-page SEO, Google Analytics 4 / GTM / Meta Pixel setup, and ongoing maintenance.",
  },
  {
    id: "woocommerce-ecommerce-websites",
    question: "Do you develop WooCommerce eCommerce websites?",
    answer:
      "Yes. I develop WooCommerce stores with product management, shopping cart functionality, checkout configuration, and supported payment gateway integrations.",
  },
  {
    id: "remote-clients-outside-madurai",
    question: "Do you work with clients outside Madurai?",
    answer:
      "Yes. I accept remote website development projects from businesses, agencies, and entrepreneurs across Tamil Nadu and other parts of India.",
  },
  {
    id: "wordpress-website-cost",
    question: "How much does a WordPress website cost?",
    answer:
      "Website development costs depend on the number of pages, design requirements, functionality, integrations, and project scope. Contact me with your requirements for a project-specific quotation.",
  },
  {
    id: "hire-web-developer-madurai",
    question: "How can I hire you for a website development project?",
    answer:
      "You can contact me through the website enquiry form, email, or phone. Share your project requirements, and we can discuss the scope, timeline, and estimated cost.",
  },
];
