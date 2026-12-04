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

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rg-holidays",
    isPlaceholder: false,
    quote:
      "Your UI design was good and the color selection looked clean, giving our tour and travel agency website a fresh, inviting look.",
    authorLabel: "RG Holidays",
    roleLabel: "Tour & Travel Agency",
    rating: 4,
  },
  {
    id: "railway-school-madurai",
    isPlaceholder: false,
    quote:
      "Your UI design was good and the color theme looked clean, giving our school website an organized, modern, and welcoming layout.",
    authorLabel: "Railway School Madurai",
    roleLabel: "Educational Institution",
    rating: 4,
  },
];
