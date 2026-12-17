"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { MessageSquare, X } from "lucide-react";

const ChatDrawer = dynamic(
  () => import("./ChatDrawer").then((mod) => mod.ChatDrawer),
  { ssr: false }
);

/**
 * Floating Nivas AI launcher. Lazy-loads the interactive chat drawer only when
 * opened so initial page bundle and Core Web Vitals stay unaffected.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && <ChatDrawer onClose={() => setOpen(false)} />}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="nivas-ai-drawer"
        aria-label={open ? "Close Nivas AI chat" : "Open Nivas AI chat assistant"}
        className="fixed bottom-[calc(74px+env(safe-area-inset-bottom))] right-4 z-50 inline-flex h-12 min-w-[48px] cursor-pointer items-center gap-2 rounded-full bg-brand-accent-btn px-4 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow ring-1 ring-white/20 transition-all duration-200 hover:bg-brand-accent-hover focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-bg md:bottom-6 md:right-6"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{open ? "Close" : "Nivas AI"}</span>
      </button>
    </>
  );
}
