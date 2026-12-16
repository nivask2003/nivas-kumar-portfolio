"use client";

import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { SOCIAL_LINKS, type SocialLinkItem } from "@/data/site";
import { MagneticButton } from "./MagneticButton";

const ICON_MAP: Record<SocialLinkItem["name"], typeof FaGithub> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Twitter: FaXTwitter,
  Instagram: FaInstagram,
  WhatsApp: FaWhatsapp,
};

interface SocialIconsProps {
  size?: "sm" | "md";
}

export function SocialIcons({ size = "md" }: SocialIconsProps) {
  const dimensionClass = size === "sm" ? "h-10 w-10" : "h-11 w-11";
  const activeLinks = SOCIAL_LINKS.filter(
    (item) => item.href && item.href !== "#"
  );

  if (activeLinks.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-3">
      {activeLinks.map((item) => {
        const Icon = ICON_MAP[item.name];
        return (
          <li key={item.name}>
            <MagneticButton strength={0.35}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                title={item.name}
                className={`inline-flex ${dimensionClass} cursor-pointer items-center justify-center rounded-full border border-white/15 bg-brand-surface text-brand-text-secondary transition-colors duration-200 hover:border-brand-accent hover:bg-brand-accent/10 hover:text-brand-accent`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </li>
        );
      })}
    </ul>
  );
}
