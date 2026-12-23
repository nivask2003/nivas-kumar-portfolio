"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type {
  BlogCardPayload,
  ProjectCardPayload,
} from "@/data/knowledge";
import { CHAT_LIMITS } from "@/lib/chatConfig";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  projects?: ProjectCardPayload[];
  blogs?: BlogCardPayload[];
  leadSaved?: {
    name: string;
    contact: string;
    service: string;
  };
  consentPrompt?: boolean;
  errorFallback?: boolean;
}

interface ChatDrawerProps {
  onClose: () => void;
}

const SUGGESTED_QUESTIONS = [
  "What services do you offer?",
  "Show me your projects",
  "Show me your blog guides",
  "I need a website",
] as const;

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "model",
  text: "Hi! I'm Nivas AI — Nivas Kumar's portfolio assistant. Ask me about his WordPress, WooCommerce, or front-end services, browse live projects or blog guides, or start a project enquiry (English, Tamil, or Tanglish).",
};

/** Renders simple inline **bold** and *italic* segments safely without HTML injection. */
function renderInlineBold(text: string) {
  const normalized = text.replace(/^\*\s+/gm, "• ");
  const parts = normalized.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic text-brand-text-secondary">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function ProjectChatCard({ project }: { project: ProjectCardPayload }) {
  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-brand-bg/90 p-3">
      {project.previewImage ? (
        <div className="relative mb-2.5 aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10">
          <Image
            src={project.previewImage}
            alt={`${project.title} preview`}
            fill
            sizes="340px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="relative mb-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-brand-surface px-2.5 py-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <Globe
              className="h-3.5 w-3.5 shrink-0 text-brand-accent"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[10px] text-brand-text-secondary">
              {project.domain}
            </span>
          </div>
          <span
            className="ml-2 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-black"
            style={{ backgroundColor: project.mockupAccent }}
          >
            {project.category}
          </span>
        </div>
      )}

      <h3 className="font-display text-sm font-bold text-white">
        {project.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-brand-muted">
        {project.summary}
      </p>

      <ul className="mt-2 flex flex-wrap gap-1">
        {project.tags.slice(0, 4).map((tag) => (
          <li
            key={tag}
            className="rounded border border-white/10 bg-brand-surface px-2 py-0.5 font-mono text-[10px] text-brand-text-secondary"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2">
        <Link
          href={project.caseStudyPath}
          className="inline-flex items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
        >
          <span>Case Study</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded border border-brand-border-accent bg-brand-accent/10 px-2.5 py-1 text-[11px] font-semibold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
        >
          <span>Live Site</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function BlogChatCard({
  post,
  onNavigate,
}: {
  post: BlogCardPayload;
  onNavigate: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-brand-bg/90 p-3">
      <div className="relative mb-2.5 aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10">
        <Image
          src={post.featuredImage}
          alt={post.featuredImageAlt}
          fill
          sizes="340px"
          className="object-cover"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-black"
          style={{ backgroundColor: post.accentColor }}
        >
          <BookOpen className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{post.category}</span>
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-brand-muted">
          <Clock className="h-2.5 w-2.5 text-brand-accent" aria-hidden="true" />
          <span>{post.readTime}</span>
        </span>
      </div>

      <h3 className="mt-2 font-display text-sm font-bold leading-snug text-white">
        {post.title}
      </h3>
      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-brand-muted">
        {post.excerpt}
      </p>

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
        <Link
          href={post.path}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 rounded border border-brand-border-accent bg-brand-accent/10 px-2.5 py-1 text-[11px] font-semibold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
        >
          <span>Read Guide</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ChatDrawer({ onClose }: ChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [challenge, setChallenge] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();

    let cancelled = false;
    void fetch("/api/chat", { method: "GET", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { challenge?: string } | null) => {
        if (!cancelled && data?.challenge) {
          setChallenge(data.challenge);
        }
      })
      .catch(() => {
        // Challenge fetch failure will safely prompt retry on saveLead if needed.
      });

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isStreaming]);

  const sendMessage = async (
    rawText: string,
    opts?: { consentConfirmed?: boolean }
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;
    if (trimmed.length > CHAT_LIMITS.maxMessageLength) {
      setErrorBanner(
        `Please keep your message under ${CHAT_LIMITS.maxMessageLength} characters.`
      );
      return;
    }

    setErrorBanner(null);
    const userMsgId = `u-${Date.now()}`;
    const assistantMsgId = `a-${Date.now() + 1}`;

    const historyForServer = messages
      .filter((m) => m.id !== "welcome" && m.text.trim().length > 0)
      .slice(-CHAT_LIMITS.maxHistoryMessages)
      .map((m) => ({
        role: m.role,
        text: m.text.slice(0, CHAT_LIMITS.maxHistoryItemLength),
      }));

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", text: trimmed },
      { id: assistantMsgId, role: "model", text: "" },
    ]);
    setInput("");
    setIsStreaming(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
          hp_field: honeypot,
          challenge,
          consentConfirmed: opts?.consentConfirmed === true,
        }),
      });

      if (!response.ok || !response.body) {
        const errData = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          errData?.error ||
            "Nivas AI could not reply right now. Please use the Contact page form."
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const clean = line.trim();
          if (!clean) continue;

          try {
            const event = JSON.parse(clean) as {
              type: string;
              delta?: string;
              projects?: ProjectCardPayload[];
              blogs?: BlogCardPayload[];
              lead?: { name: string; contact: string; service: string };
              error?: string;
            };

            if (event.type === "text" && event.delta) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, text: m.text + event.delta }
                    : m
                )
              );
            } else if (event.type === "projects" && event.projects) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, projects: event.projects }
                    : m
                )
              );
            } else if (event.type === "blogs" && event.blogs) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, blogs: event.blogs }
                    : m
                )
              );
            } else if (event.type === "consent_needed") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, consentPrompt: true } : m
                )
              );
            } else if (event.type === "lead_saved" && event.lead) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, leadSaved: event.lead, consentPrompt: false }
                    : m
                )
              );
            } else if (event.type === "lead_error" && event.error) {
              setErrorBanner(event.error);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, errorFallback: true } : m
                )
              );
            } else if (event.type === "error" && event.error) {
              setErrorBanner(event.error);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? {
                        ...m,
                        errorFallback: true,
                        text: m.text || event.error || "Unable to reply right now.",
                      }
                    : m
                )
              );
            }
          } catch {
            // Skip partial malformed NDJSON chunk safely.
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to reach Nivas AI. Please use the Contact page.";
      setErrorBanner(msg);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                errorFallback: true,
                text: msg,
              }
            : m
        )
      );
    } finally {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId &&
          !m.text.trim() &&
          !m.projects?.length &&
          !m.blogs?.length &&
          !m.leadSaved
            ? {
                ...m,
                errorFallback: true,
                text: "Automated delivery is unavailable right now. Please use the Contact form instead.",
              }
            : m
        )
      );
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([WELCOME_MESSAGE]);
    setErrorBanner(null);
    setInput("");
  };

  const showSuggestions = messages.length === 1 && !isStreaming;

  return (
    <motion.div
      id="nivas-ai-drawer"
      role="dialog"
      aria-modal="false"
      aria-labelledby="nivas-ai-title"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }
      }
      transition={{ duration: 0.2 }}
      className="fixed bottom-[calc(132px+env(safe-area-inset-bottom))] left-3 right-3 z-50 flex max-h-[68vh] flex-col overflow-hidden rounded-2xl border border-white/15 bg-brand-surface shadow-card-dark sm:left-auto sm:right-6 sm:w-[400px] md:bottom-20 md:max-h-[76vh]"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-brand-bg/90 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-border-accent bg-brand-accent/15 text-brand-accent">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="nivas-ai-title"
              className="font-display text-sm font-extrabold tracking-wide text-white"
            >
              Nivas AI
            </h2>
            <p className="font-mono text-[10px] text-brand-muted">
              Nivas Kumar&apos;s Portfolio Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            disabled={isStreaming}
            title="Start a fresh conversation"
            aria-label="Start a fresh conversation"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-brand-muted transition-colors hover:border-white/25 hover:text-white disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Nivas AI chat"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-brand-muted transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Chat History */}
      <div
        ref={scrollRef}
        aria-live="polite"
        className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                msg.role === "user"
                  ? "rounded-br-sm bg-brand-accent-btn text-white"
                  : "rounded-bl-sm border border-white/10 bg-brand-bg/90 text-brand-text-secondary"
              }`}
            >
              {msg.text ? (
                <p className="whitespace-pre-wrap break-words">
                  {msg.role === "model" ? renderInlineBold(msg.text) : msg.text}
                </p>
              ) : (
                <span className="inline-flex items-center gap-2 text-brand-muted">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>Thinking...</span>
                </span>
              )}
            </div>

            {/* Tool-rendered Portfolio Project Cards */}
            {msg.projects && msg.projects.length > 0 && (
              <div className="mt-2.5 w-full space-y-2.5">
                {msg.projects.map((project) => (
                  <ProjectChatCard key={project.slug} project={project} />
                ))}
              </div>
            )}

            {/* Tool-rendered Blog Guide Cards */}
            {msg.blogs && msg.blogs.length > 0 && (
              <div className="mt-2.5 w-full space-y-2.5">
                {msg.blogs.map((post) => (
                  <BlogChatCard
                    key={post.slug}
                    post={post}
                    onNavigate={onClose}
                  />
                ))}
              </div>
            )}

            {/* Quick Consent Button if model requested confirmation */}
            {msg.consentPrompt && !isStreaming && (
              <button
                type="button"
                onClick={() =>
                  void sendMessage("Yes, please send my enquiry to Nivas.", {
                    consentConfirmed: true,
                  })
                }
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-brand-accent-btn px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-accent-hover"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Confirm &amp; Send Enquiry</span>
              </button>
            )}

            {/* Confirmed Lead Banner */}
            {msg.leadSaved && (
              <div className="mt-2 flex w-full items-start gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>
                  Enquiry sent to Nivas for <strong>{msg.leadSaved.name}</strong> ({msg.leadSaved.service}).
                </span>
              </div>
            )}

            {/* Direct Contact Page Fallback on Failure */}
            {msg.errorFallback && (
              <Link
                href="/contact"
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-brand-border-accent bg-brand-accent/10 px-3 py-1.5 text-xs font-semibold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
              >
                <span>Open Contact Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        ))}

        {/* Suggested Starter Chips */}
        {showSuggestions && (
          <div className="pt-1">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-brand-muted">
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="cursor-pointer rounded-full border border-white/15 bg-brand-bg px-3 py-1.5 text-left text-xs font-medium text-brand-text-secondary transition-colors hover:border-brand-accent hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Inline Error Banner */}
      {errorBanner && (
        <div
          role="alert"
          className="mx-3 mb-2 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-[11px] text-red-200"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
          <span className="flex-1">{errorBanner}</span>
          <Link
            href="/contact"
            onClick={onClose}
            className="shrink-0 font-semibold text-white underline"
          >
            Contact Form
          </Link>
        </div>
      )}

      {/* Message Form */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-white/10 bg-brand-bg/85 px-3 pb-3 pt-2.5"
      >
        {/* Honeypot anti-bot field */}
        <input
          type="text"
          name="hp_field"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex items-end gap-2">
          <label htmlFor="nivas-ai-input" className="sr-only">
            Ask Nivas AI a question
          </label>
          <textarea
            id="nivas-ai-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleTextareaKeyDown}
            maxLength={CHAT_LIMITS.maxMessageLength}
            disabled={isStreaming}
            placeholder="Ask in English, Tamil, or Tanglish..."
            className="max-h-24 min-h-[42px] flex-1 resize-none rounded-xl border border-white/15 bg-brand-surface px-3.5 py-2.5 text-xs text-white placeholder:text-brand-muted focus:border-brand-accent focus:outline-none disabled:opacity-60 sm:text-sm"
          />
          <button
            type="submit"
            disabled={isStreaming || input.trim().length === 0}
            aria-label="Send message"
            className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-brand-accent-btn text-white transition-colors hover:bg-brand-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isStreaming ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-brand-muted">
          <span>
            Privacy: Enquiry details you confirm are saved &amp; emailed to Nivas. Avoid sensitive data.
          </span>
          {input.length > 350 && (
            <span className="shrink-0 font-mono">
              {input.length}/{CHAT_LIMITS.maxMessageLength}
            </span>
          )}
        </div>
      </form>
    </motion.div>
  );
}
