import type { ServiceSlug } from "./servicePages";

export interface ProjectItem {
  slug: string;
  domain: string;
  title: string;
  category: string;
  seoTitle: string; // Under 60 characters
  seoDescription: string; // Under 155 characters
  description: string;
  tags: string[];
  url: string;
  // TODO: Capture real screenshots, save them to /public/projects/<slug>.webp,
  // and set previewImage to "/projects/<slug>.webp" to swap out the styled mockup.
  previewImage?: string;
  mockupAccent: string;
  mockupLabel: string;
  clientType: string;
  goal: string;
  role: string;
  whatIBuilt: string[];
  tools: string[];
  results: string[];
  resultsTodo: string;
  screenshotTodo: string;
  relatedServiceSlug: ServiceSlug;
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
    seoTitle: "Shree Tours Chennai Case Study | Nivas Kumar",
    seoDescription:
      "WordPress website built for Shree Tours Chennai featuring responsive tour package pages, enquiry flows, and on-page SEO.",
    description:
      "Responsive WordPress website for a Chennai pilgrimage tours agency with clear tour packages and inquiry flows.",
    tags: ["WordPress", "Elementor", "Responsive", "SEO"],
    url: "https://shreetourschennai.com",
    mockupAccent: "#FF6B1A",
    mockupLabel: "Pilgrimage Tours & Packages",
    clientType: "Pilgrimage & Tours Travel Agency (Chennai, Tamil Nadu)",
    goal: "Present temple tour and pilgrimage packages clearly on mobile and desktop with simple customer enquiry pathways.",
    role: "WordPress & Elementor Pro Developer",
    whatIBuilt: [
      "Structured WordPress pages organizing pilgrimage destinations and tour itineraries clearly",
      "Responsive mobile-first layouts built in Elementor Pro for quick phone browsing",
      "Clean enquiry pathways and call-to-action sections on key package pages",
      "On-page heading structure and essential SEO metadata setup",
    ],
    tools: ["WordPress", "Elementor Pro", "HTML5", "CSS3", "On-Page SEO"],
    results: [
      "Delivered a live responsive travel website at shreetourschennai.com compatible with mobile and desktop browsers.",
    ],
    resultsTodo:
      "[TODO: Add verified client enquiry count or PageSpeed before/after metrics once confirmed with client/agency.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/shreetourschennai.webp and set previewImage.]",
    relatedServiceSlug: "wordpress-development",
  },
  {
    slug: "rgholidays",
    domain: "rgholidays.in",
    title: "RG Holidays",
    category: "Travel & Tours · Madurai",
    seoTitle: "RG Holidays Case Study | WordPress Travel Website",
    seoDescription:
      "WordPress and Elementor travel website for RG Holidays, a Madurai travel agency, built with Fluent Forms enquiry workflows.",
    description:
      "Responsive WordPress website for a Madurai travel agency built with Elementor and Fluent Forms for clean package discovery and lead capture.",
    tags: ["WordPress", "Elementor", "Fluent Forms", "Madurai"],
    url: "https://rgholidays.in/",
    mockupAccent: "#38BDF8",
    mockupLabel: "Madurai Travel Agency Portal",
    clientType: "Travel & Tour Agency (Madurai, Tamil Nadu)",
    goal: "Showcase India and tour packages cleanly with an inviting layout and streamlined booking/enquiry capture via Fluent Forms.",
    role: "WordPress & Elementor Developer",
    whatIBuilt: [
      "Custom WordPress and Elementor page layouts showcasing travel packages cleanly across desktop and mobile",
      "Structured customer enquiry and callback workflows using Fluent Forms",
      "Cohesive color theme and mobile-friendly navigation tailored for travelers browsing from phones",
    ],
    tools: ["WordPress", "Elementor", "Fluent Forms", "Responsive CSS"],
    results: [
      "Launched a live Madurai travel agency website at rgholidays.in (receiving client appreciation for clean UI design and color selection).",
    ],
    resultsTodo:
      "[TODO: Add confirmed booking/enquiry volume or PageSpeed metrics once verified with the client.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/rgholidays.webp and set previewImage.]",
    relatedServiceSlug: "wordpress-development",
  },
  {
    slug: "brainbreakers",
    domain: "brainbreakers.in",
    title: "Brain Breakers Academy",
    category: "EdTech & Diploma Courses",
    seoTitle: "Brain Breakers Academy Case Study | Nivas Kumar",
    seoDescription:
      "Responsive WordPress website for Brain Breakers Academy featuring structured diploma course pages, lead capture, and speed optimization.",
    description:
      "Responsive WordPress website for an EdTech academy featuring structured diploma course pages and lead capture.",
    tags: ["WordPress", "Elementor", "Course Pages", "Speed"],
    url: "https://brainbreakers.in",
    mockupAccent: "#38BDF8",
    mockupLabel: "EdTech Diploma Portal",
    clientType: "EdTech & Diploma Training Academy",
    goal: "Organize multiple diploma courses cleanly for prospective students and streamline course enquiry collection.",
    role: "WordPress Developer",
    whatIBuilt: [
      "Modular diploma course listing and course detail sections built with Elementor Pro",
      "Responsive student-friendly layout tested across mobile and desktop screen widths",
      "Structured lead-capture sections linking directly to admission enquiries",
      "Image and front-end asset optimization for responsive page loading",
    ],
    tools: ["WordPress", "Elementor Pro", "CSS3", "JavaScript", "Speed Optimization"],
    results: [
      "Launched a structured course presentation portal at brainbreakers.in with mobile-friendly course discovery.",
    ],
    resultsTodo:
      "[TODO: Add confirmed student enquiry metrics, PageSpeed score, or agency engagement dates.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/brainbreakers.webp and set previewImage.]",
    relatedServiceSlug: "wordpress-development",
  },
  {
    slug: "yugaviacademy",
    domain: "yugaviacademy.com",
    title: "Yugavi Academy",
    category: "Exam Coaching",
    seoTitle: "Yugavi Academy Case Study | Nivas Kumar",
    seoDescription:
      "Responsive WordPress website for Yugavi Academy exam coaching with clear course hierarchy, mobile layout, and on-page SEO.",
    description:
      "Responsive WordPress website for a competitive exam coaching academy optimized for clarity and conversions.",
    tags: ["WordPress", "Elementor", "Responsive", "On-Page SEO"],
    url: "https://yugaviacademy.com",
    mockupAccent: "#34D399",
    mockupLabel: "Competitive Exam Coaching",
    clientType: "Competitive Exam Coaching Institute",
    goal: "Present coaching programs clearly and make batch information and enquiry actions easy to locate on mobile.",
    role: "WordPress & On-Page SEO Developer",
    whatIBuilt: [
      "Clean WordPress page hierarchy showcasing competitive exam coaching tracks",
      "Responsive section layouts built for readability on smartphone viewports",
      "On-page SEO heading and metadata structure across public pages",
    ],
    tools: ["WordPress", "Elementor Pro", "Responsive CSS", "On-Page SEO"],
    results: [
      "Deployed a live responsive coaching website at yugaviacademy.com with clear program navigation.",
    ],
    resultsTodo:
      "[TODO: Add confirmed search visibility gains or enquiry outcomes once verified.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/yugaviacademy.webp and set previewImage.]",
    relatedServiceSlug: "seo",
  },
  {
    slug: "mannainarayanasamymatrichrsecschool",
    domain: "mannainarayanasamymatrichrsecschool.com",
    title: "Mannai Narayanasamy School",
    category: "Education Institution",
    seoTitle: "Mannai Narayanasamy School Case Study | Nivas",
    seoDescription:
      "Responsive school website built with HTML, CSS, JavaScript, and Bootstrap 3 for parent and student communication.",
    description:
      "Mannai Narayanasamy Matric Hr. Sec. School website built with HTML, CSS, JavaScript, and Bootstrap 3 for accessible parent and student communication.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap 3"],
    url: "https://mannainarayanasamymatrichrsecschool.com",
    mockupAccent: "#FBBF24",
    mockupLabel: "Matric Hr. Sec. School",
    clientType: "Matriculation Higher Secondary School",
    goal: "Provide parents and prospective students with reliable access to school details, academics, and contact info.",
    role: "Front-End Web Developer",
    whatIBuilt: [
      "Responsive multi-section school layout built cleanly with HTML, CSS, JavaScript, and Bootstrap 3",
      "Mobile-friendly grid and navigation structure for parents accessing school information on phones",
      "Cross-browser interactive components and hosting, DNS, and SSL certificate deployment",
    ],
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap 3"],
    results: [
      "Published a responsive HTTPS-secured school website at mannainarayanasamymatrichrsecschool.com using HTML, CSS, JavaScript, and Bootstrap 3.",
    ],
    resultsTodo:
      "[TODO: Add confirmed parent/admissions feedback or engagement metrics.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/mannainarayanasamymatrichrsecschool.webp and set previewImage.]",
    relatedServiceSlug: "responsive-web-design",
  },
  {
    slug: "bhaarathvidhyabhavan",
    domain: "bhaarathvidhyabhavan.com",
    title: "Bhaarath Vidhya Bhavan",
    category: "Education Institution",
    seoTitle: "Bhaarath Vidhya Bhavan Case Study | Nivas Kumar",
    seoDescription:
      "Responsive school website for Bhaarath Vidhya Bhavan built with HTML, CSS, JavaScript, and Bootstrap 5.",
    description:
      "Bhaarath Vidhya Bhavan Matriculation Higher Secondary School website built with HTML, CSS, JavaScript, and Bootstrap 5.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    url: "https://bhaarathvidhyabhavan.com",
    mockupAccent: "#A78BFA",
    mockupLabel: "Matriculation Hr. Sec. School",
    clientType: "Matriculation Higher Secondary School",
    goal: "Showcase school campus details, academic highlights, and admissions guidance in a clean, fast-loading responsive layout.",
    role: "Front-End & Performance Developer",
    whatIBuilt: [
      "Custom responsive campus and admissions pages built with HTML, CSS, JavaScript, and Bootstrap 5",
      "Asset optimization and clean front-end structure for smoother mobile loading",
      "Cross-browser responsive checks across desktop and mobile screen widths",
    ],
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    results: [
      "Delivered a clean, mobile-tested institutional website at bhaarathvidhyabhavan.com using HTML, CSS, JavaScript, and Bootstrap 5.",
    ],
    resultsTodo:
      "[TODO: Add confirmed Core Web Vitals / PageSpeed metrics once measured and approved to publish.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/bhaarathvidhyabhavan.webp and set previewImage.]",
    relatedServiceSlug: "responsive-web-design",
  },
  {
    slug: "railwayschoolmadurai",
    domain: "railwayschoolmadurai.ac.in",
    title: "Railway School Madurai",
    category: "Education Institution",
    seoTitle: "Railway School Madurai Case Study | Nivas Kumar",
    seoDescription:
      "Responsive website for Railway Higher Secondary School, Madurai built with HTML, CSS, JavaScript, and Bootstrap 5.",
    description:
      "Responsive website for Railway Higher Secondary School, Madurai built with HTML, CSS, JavaScript, and Bootstrap 5.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    url: "https://railwayschoolmadurai.ac.in",
    mockupAccent: "#FB7185",
    mockupLabel: "Railway Hr. Sec. School, Madurai",
    clientType: "Higher Secondary School (Madurai, Tamil Nadu)",
    goal: "Modernize the school's digital presence in Madurai with organized sections, clear typography, and mobile usability.",
    role: "Front-End Web Developer",
    whatIBuilt: [
      "Structured multi-page front-end layout built with HTML, CSS, JavaScript, and Bootstrap 5 for school profile, academics, and notices",
      "Responsive navigation and accessible typography tested across desktop and mobile browsers",
      "Clean on-page metadata and heading organization for institutional pages",
    ],
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "On-Page SEO"],
    results: [
      "Launched a structured, mobile-friendly website at railwayschoolmadurai.ac.in built with HTML, CSS, JavaScript, and Bootstrap 5 (receiving client appreciation for clean UI design and welcoming layout).",
    ],
    resultsTodo:
      "[TODO: Add exact analytics or PageSpeed outcomes once verified with the school.]",
    screenshotTodo:
      "[TODO: Save a live desktop screenshot to /public/projects/railwayschoolmadurai.webp and set previewImage.]",
    relatedServiceSlug: "responsive-web-design",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((item) => item.slug === slug);
}

