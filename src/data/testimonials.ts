export interface TestimonialItem {
  id: string;
  isPlaceholder: boolean;
  quote: string;
  authorLabel: string;
  roleLabel: string;
  rating: number | null;
}

// Toggle this single flag to false if you want to hide the Testimonials section
// until real client reviews are added.
export const SHOW_TESTIMONIALS = true;

export const TESTIMONIALS_HEADER = {
  eyebrow: "Testimonials",
  heading: "What Clients Say",
};

// TODO: Replace these 3 placeholder entries with verified client testimonials,
// real client names/roles, and set isPlaceholder to false on each item.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "placeholder-1",
    isPlaceholder: true,
    quote:
      "Add real client testimonial here. Highlight project delivery, WordPress craft, communication, and measurable site speed results.",
    authorLabel: "Placeholder Client 01",
    roleLabel: "Role / Company (Pending)",
    rating: null,
  },
  {
    id: "placeholder-2",
    isPlaceholder: true,
    quote:
      "Add real client testimonial here. Feature feedback from an agency lead, school administrator, or eCommerce store owner.",
    authorLabel: "Placeholder Client 02",
    roleLabel: "Role / Company (Pending)",
    rating: null,
  },
  {
    id: "placeholder-3",
    isPlaceholder: true,
    quote:
      "Add real client testimonial here. Share real outcomes around Elementor Pro design fidelity, SEO, or Core Web Vitals.",
    authorLabel: "Placeholder Client 03",
    roleLabel: "Role / Company (Pending)",
    rating: null,
  },
];
