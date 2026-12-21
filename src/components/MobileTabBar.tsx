"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, FolderKanban, Home, Mail, User } from "lucide-react";

const TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Briefcase },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "About", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
] as const;

export function MobileTabBar() {
  const pathname = usePathname();
  const currentPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  return (
    <nav
      aria-label="Mobile app navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? currentPath === "/"
              : currentPath === tab.href ||
                currentPath.startsWith(`${tab.href}/`);

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] font-semibold tracking-wide transition-all duration-150 active:scale-95 ${
                  isActive ? "text-brand-accent" : "text-brand-muted"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-[2.5px] w-8 rounded-full bg-brand-accent"
                  />
                )}
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
