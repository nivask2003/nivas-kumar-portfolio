export interface AchievementItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: "experience" | "companies" | "websites" | "technologies" | "responsive";
}

export const ACHIEVEMENTS_HEADER = {
  eyebrow: "Achievements",
  heading: "Numbers That Define Me",
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "years-experience",
    value: 2,
    suffix: "+",
    label: "Years Experience",
    icon: "experience",
  },
  {
    id: "agency-roles",
    value: 3,
    suffix: "",
    label: "Agency Roles",
    icon: "companies",
  },
  {
    id: "live-websites",
    value: 6,
    suffix: "+",
    label: "Live Websites Delivered",
    icon: "websites",
  },
  {
    id: "core-technologies",
    value: 10,
    suffix: "+",
    label: "Technologies",
    icon: "technologies",
  },
  {
    id: "responsive-tested",
    value: 100,
    suffix: "%",
    label: "Responsive & Cross-Browser",
    icon: "responsive",
  },
];
