export interface ProjectItem {
  slug: string;
  domain: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
  // TODO: Capture real screenshots, save them to /public/projects/<slug>.webp,
  // and set previewImage to "/projects/<slug>.webp" to swap out the styled mockup.
  previewImage?: string;
  mockupAccent: string;
  mockupLabel: string;
}

export const PROJECTS_HEADER = {
  eyebrow: "Website Development Projects",
  heading: "WordPress and Website Development Projects",
  viewAllLabel: "View All Projects",
  showLessLabel: "Show Featured Only",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "shreetourschennai",
    domain: "shreetourschennai.com",
    title: "Shree Tours Chennai",
    category: "Travel & Pilgrimage",
    description:
      "Responsive WordPress website for a Chennai pilgrimage tours agency with clear tour packages and inquiry flows.",
    tags: ["WordPress", "Elementor", "Responsive", "SEO"],
    url: "https://shreetourschennai.com",
    mockupAccent: "#FF6B1A",
    mockupLabel: "Pilgrimage Tours & Packages",
  },
  {
    slug: "brainbreakers",
    domain: "brainbreakers.in",
    title: "Brain Breakers Academy",
    category: "EdTech & Diploma Courses",
    description:
      "Responsive WordPress website for an EdTech academy featuring structured diploma course pages and lead capture.",
    tags: ["WordPress", "Elementor", "Course Pages", "Speed"],
    url: "https://brainbreakers.in",
    mockupAccent: "#38BDF8",
    mockupLabel: "EdTech Diploma Portal",
  },
  {
    slug: "yugaviacademy",
    domain: "yugaviacademy.com",
    title: "Yugavi Academy",
    category: "Exam Coaching",
    description:
      "Responsive WordPress website for a competitive exam coaching academy optimized for clarity and conversions.",
    tags: ["WordPress", "Elementor", "Responsive", "On-Page SEO"],
    url: "https://yugaviacademy.com",
    mockupAccent: "#34D399",
    mockupLabel: "Competitive Exam Coaching",
  },
  {
    slug: "mannainarayanasamymatrichrsecschool",
    domain: "mannainarayanasamymatrichrsecschool.com",
    title: "Mannai Narayanasamy School",
    category: "Education Institution",
    description:
      "Mannai Narayanasamy Matric Hr. Sec. School website built for accessible parent and student communication.",
    tags: ["WordPress", "Elementor", "Responsive", "DNS & SSL"],
    url: "https://mannainarayanasamymatrichrsecschool.com",
    mockupAccent: "#FBBF24",
    mockupLabel: "Matric Hr. Sec. School",
  },
  {
    slug: "bhaarathvidhyabhavan",
    domain: "bhaarathvidhyabhavan.com",
    title: "Bhaarath Vidhya Bhavan",
    category: "Education Institution",
    description:
      "Bhaarath Vidhya Bhavan Matriculation Higher Secondary School website with clean campus and admissions layout.",
    tags: ["WordPress", "Elementor", "Performance", "Responsive"],
    url: "https://bhaarathvidhyabhavan.com",
    mockupAccent: "#A78BFA",
    mockupLabel: "Matriculation Hr. Sec. School",
  },
  {
    slug: "railwayschoolmadurai",
    domain: "railwayschoolmadurai.ac.in",
    title: "Railway School Madurai",
    category: "Education Institution",
    description:
      "Responsive WordPress website for Railway Higher Secondary School, Madurai with mobile-friendly navigation.",
    tags: ["WordPress", "Elementor", "Cross-Browser", "SEO"],
    url: "https://railwayschoolmadurai.ac.in",
    mockupAccent: "#FB7185",
    mockupLabel: "Railway Hr. Sec. School, Madurai",
  },
];
