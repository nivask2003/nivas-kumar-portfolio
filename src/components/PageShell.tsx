import type { ReactNode } from "react";
import { BackToTopButton } from "./BackToTopButton";
import { ChatWidget } from "./ChatWidget";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface PageShellProps {
  children: ReactNode;
}

/** Shared server-friendly wrapper for standalone subpages (no blocking preloader). */
export function PageShell({ children }: PageShellProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[70vh] bg-brand-bg">
        {children}
      </main>
      <Footer />
      <BackToTopButton />
      <ChatWidget />
    </>
  );
}
