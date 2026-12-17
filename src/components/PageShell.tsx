import type { ReactNode } from "react";
import { BackToTopButton } from "./BackToTopButton";
import { ChatWidget } from "./ChatWidget";
import { Footer } from "./Footer";
import { MobileAppBar } from "./MobileAppBar";
import { MobileTabBar } from "./MobileTabBar";
import { Navbar } from "./Navbar";

interface PageShellProps {
  children: ReactNode;
}

/** Shared server-friendly wrapper for standalone subpages (no blocking preloader). */
export function PageShell({ children }: PageShellProps) {
  return (
    <>
      <Navbar />
      <MobileAppBar />
      <main
        id="main-content"
        className="min-h-[70vh] bg-brand-bg pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0"
      >
        {children}
      </main>
      <Footer />
      <BackToTopButton />
      <ChatWidget />
      <MobileTabBar />
    </>
  );
}
