export interface TechItem {
  name: string;
  iconKey:
    | "wordpress"
    | "elementor"
    | "woocommerce"
    | "html5"
    | "css3"
    | "javascript"
    | "php"
    | "mysql"
    | "react"
    | "bootstrap";
  brandColor: string;
}

export interface ToolChip {
  name: string;
  iconKey: "analytics" | "gtm" | "metapixel" | "git" | "hosting";
}

export const SKILLS_HEADER = {
  eyebrow: "Tech Stack",
  heading: "Technologies I Work With",
  subtitle:
    "Core stack for my work as a WordPress Developer, JavaScript Developer, React.js Developer, and Full Stack Web Developer.",
};

export const TECH_STACK: TechItem[] = [
  { name: "WordPress", iconKey: "wordpress", brandColor: "#21759B" },
  { name: "Elementor", iconKey: "elementor", brandColor: "#92003B" },
  { name: "WooCommerce", iconKey: "woocommerce", brandColor: "#7F54B3" },
  { name: "HTML5", iconKey: "html5", brandColor: "#E34F26" },
  { name: "CSS3", iconKey: "css3", brandColor: "#1572B6" },
  { name: "JavaScript", iconKey: "javascript", brandColor: "#F7DF1E" },
  { name: "PHP", iconKey: "php", brandColor: "#777BB4" },
  { name: "MySQL", iconKey: "mysql", brandColor: "#4479A1" },
  { name: "React", iconKey: "react", brandColor: "#61DAFB" },
  { name: "Bootstrap 5", iconKey: "bootstrap", brandColor: "#7952B3" },
];

export const TOOLING_CHIPS: ToolChip[] = [
  { name: "Google Analytics", iconKey: "analytics" },
  { name: "Google Tag Manager", iconKey: "gtm" },
  { name: "Meta Pixel", iconKey: "metapixel" },
  { name: "Git", iconKey: "git" },
  { name: "Hosting, SSL & DNS", iconKey: "hosting" },
];
