"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { gsap, slideInLeft, slideInRight } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SectionHeader } from "./SectionHeader";

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: string;
}

type FieldErrors = Partial<
  Record<keyof Omit<FormFields, "botcheck"> | "recaptcha", string>
>;

interface GrecaptchaInstance {
  ready: (cb: () => void) => void;
  render: (
    container: HTMLElement,
    params: {
      sitekey: string;
      theme?: "dark" | "light";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => number;
  reset: (widgetId?: number) => void;
}

declare global {
  interface Window {
    grecaptcha?: GrecaptchaInstance;
  }
}

const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "";

function DottedGlobe() {
  const shouldReduceMotion = useReducedMotion();

  // Deterministic latitude/longitude dots for a crisp wireframe dotted globe
  const dots: Array<{ cx: number; cy: number; r: number; opacity: number }> = [];
  const latCount = 11;
  for (let i = 1; i < latCount; i++) {
    const phi = (i / latCount) * Math.PI;
    const y = 120 - Math.cos(phi) * 95;
    const ringRadius = Math.sin(phi) * 95;
    const lonCount = Math.max(8, Math.round(ringRadius / 6.2));
    for (let j = 0; j < lonCount; j++) {
      const theta = (j / lonCount) * Math.PI * 2;
      const x = 120 + Math.sin(theta) * ringRadius;
      const depth = Math.cos(theta);
      if (depth > -0.35) {
        dots.push({
          cx: Number(x.toFixed(1)),
          cy: Number(y.toFixed(1)),
          r: depth > 0.35 ? 1.55 : 1.05,
          opacity: depth > 0.35 ? 0.72 : 0.25,
        });
      }
    }
  }

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden h-[260px] w-[260px] items-center justify-center lg:flex"
    >
      {/* Breathing orange flare matching PORTFOIL.jpeg */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.65, 1, 0.65] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-5 top-4 h-24 w-24 rounded-full bg-brand-accent/35 blur-2xl"
      />
      <motion.svg
        viewBox="0 0 240 240"
        className="h-full w-full"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <radialGradient id="globeGlow" cx="32%" cy="28%" r="65%">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#D94E0B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0.12" />
          </radialGradient>
        </defs>
        <circle
          cx="120"
          cy="120"
          r="96"
          fill="none"
          stroke="url(#globeGlow)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {dots.map((dot, index) => (
          <circle
            key={index}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill={dot.cx < 115 && dot.cy < 110 ? "#FF6B1A" : "#D4A373"}
            opacity={dot.opacity}
          />
        ))}
        {/* Highlighted Star Flare on Upper-Left Meridian */}
        <circle cx="72" cy="64" r="4" fill="#FF6B1A" />
        <circle cx="72" cy="64" r="10" fill="#FF6B1A" opacity="0.25" />
      </motion.svg>
    </div>
  );
}

interface ContactProps {
  hideHeader?: boolean;
}

export function Contact({ hideHeader = false }: ContactProps = {}) {
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const infoListRef = useRef<HTMLDivElement>(null);
  const formWrapperRef = useRef<HTMLDivElement>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const recaptchaWidgetIdRef = useRef<number | null>(null);

  // Lazy-load Google reCAPTCHA v2 only when Contact section nears viewport (keeps initial LCP/TBT fast)
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || !formWrapperRef.current) return;

    let cancelled = false;
    let pollTimer = 0;

    const renderWidget = () => {
      if (
        cancelled ||
        recaptchaWidgetIdRef.current !== null ||
        !recaptchaContainerRef.current ||
        !window.grecaptcha?.ready
      ) {
        return;
      }

      window.grecaptcha.ready(() => {
        if (
          cancelled ||
          recaptchaWidgetIdRef.current !== null ||
          !recaptchaContainerRef.current ||
          !window.grecaptcha?.render
        ) {
          return;
        }
        recaptchaWidgetIdRef.current = window.grecaptcha.render(
          recaptchaContainerRef.current,
          {
            sitekey: RECAPTCHA_SITE_KEY,
            theme: "dark",
            callback: (token: string) => {
              setRecaptchaToken(token);
              setErrors((prev) => {
                if (!prev.recaptcha) return prev;
                const copy = { ...prev };
                delete copy.recaptcha;
                return copy;
              });
            },
            "expired-callback": () => setRecaptchaToken(""),
            "error-callback": () => setRecaptchaToken(""),
          }
        );
      });
    };

    const loadScript = () => {
      if (window.grecaptcha?.render) {
        renderWidget();
        return;
      }

      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="google.com/recaptcha/api.js"]'
      );
      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        document.head.appendChild(script);
      }

      pollTimer = window.setInterval(() => {
        if (window.grecaptcha?.ready) {
          window.clearInterval(pollTimer);
          renderWidget();
        }
      }, 150);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadScript();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(formWrapperRef.current);

    return () => {
      cancelled = true;
      window.clearInterval(pollTimer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!infoListRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = infoListRef.current?.querySelectorAll(".contact-info-row");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoListRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (fields.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (fields.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (fields.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      next.recaptcha = "Please complete the reCAPTCHA verification.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("idle");
    setStatusMessage("");

    // Honeypot check: silently succeed if automated bot fills hidden field
    if (fields.botcheck.trim() !== "") {
      setStatus("success");
      setStatusMessage("Thank you! Your message has been received.");
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 0);
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `[Portfolio] ${fields.subject.trim()}`
      )}&body=${encodeURIComponent(
        `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`
      )}`;
      window.location.href = mailtoUrl;
      setStatus("fallback");
      setStatusMessage(
        `Opening your email client to message ${SITE_CONFIG.email}. (Tip: Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to send directly via EmailJS.)`
      );
      return;
    }

    setStatus("submitting");
    try {
      const senderName = fields.name.trim();
      const senderEmail = fields.email.trim();
      const messageSubject = fields.subject.trim();
      const messageBody = fields.message.trim();

      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: senderName,
          from_email: senderEmail,
          reply_to: senderEmail,
          name: senderName,
          email: senderEmail,
          subject: messageSubject,
          message: messageBody,
          to_name: SITE_CONFIG.name,
          ...(recaptchaToken ? { "g-recaptcha-response": recaptchaToken } : {}),
        },
        { publicKey }
      );

      if (response.status !== 200) {
        throw new Error("EmailJS submission failed");
      }

      setStatus("success");
      setStatusMessage(
        "Thanks for reaching out! Your message has been sent and I will reply shortly."
      );
      setFields({
        name: "",
        email: "",
        subject: "",
        message: "",
        botcheck: "",
      });
      setRecaptchaToken("");
      if (recaptchaWidgetIdRef.current !== null) {
        window.grecaptcha?.reset(recaptchaWidgetIdRef.current);
      }
    } catch (err: unknown) {
      console.error("EmailJS error:", err);
      setRecaptchaToken("");
      if (recaptchaWidgetIdRef.current !== null) {
        window.grecaptcha?.reset(recaptchaWidgetIdRef.current);
      }
      const reason =
        typeof err === "object" &&
        err !== null &&
        "text" in err &&
        typeof (err as { text?: unknown }).text === "string"
          ? (err as { text: string }).text
          : err instanceof Error
            ? err.message
            : "";

      setStatus("error");
      setStatusMessage(
        reason
          ? `Unable to send message (${reason}). Please email me directly at ${SITE_CONFIG.email}.`
          : `Something went wrong sending your message. Please email me directly at ${SITE_CONFIG.email}.`
      );
    }
  };

  const errorEntries = Object.entries(errors) as Array<
    [keyof FieldErrors, string]
  >;
  const whatsappHref =
    SOCIAL_LINKS.find((item) => item.name === "WhatsApp")?.href ??
    "https://wa.me/918098988198";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/5 bg-brand-section-alt py-12 md:py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <SectionHeader
            eyebrow="Freelance Web Developer in Madurai"
            heading="Hire a WordPress Developer in Madurai"
            headingId="contact-heading"
          />
        )}

        {/* Mobile Quick Contact Bar (< 768px) */}
        <div
          aria-label="Direct contact actions"
          className={`${hideHeader ? "" : "mt-6 "}grid grid-cols-3 gap-2.5 md:hidden`}
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-brand-accent-btn px-2.5 py-2 text-xs font-bold text-white shadow-orange-glow active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-brand-surface px-2.5 py-2 text-xs font-bold text-white active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-brand-surface px-2.5 py-2 text-xs font-bold text-white active:scale-[0.98]"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>

        <div className={`${hideHeader ? "mt-6 md:mt-0 " : "mt-6 md:mt-10 "}grid items-start gap-10 lg:grid-cols-12`}>
          {/* Left Column: Contact Info List */}
          <div ref={infoListRef} className="space-y-5 lg:col-span-4">
            <div className="contact-info-row flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-surface text-brand-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-brand-accent"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="contact-info-row flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-surface text-brand-accent">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Phone
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-brand-accent"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>

            <div className="contact-info-row flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-surface text-brand-accent">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>

            <div className="contact-info-row flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-surface text-brand-accent">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Availability
                </p>
                <p className="mt-0.5 inline-flex items-center gap-2 text-sm font-medium text-white">
                  <span>{SITE_CONFIG.availability}</span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-400"
                  />
                </p>
              </div>
            </div>
          </div>

          {/* Center Column: Validated Contact Form */}
          <motion.div
            ref={formWrapperRef}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={slideInLeft}
            className="lg:col-span-5"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-white/10 bg-brand-surface/50 p-5 sm:p-6"
            >
              {/* Accessible Error Summary on Failed Submit */}
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="contact-error-summary"
                  className="rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200"
                >
                  <p
                    id="contact-error-summary"
                    className="flex items-center gap-2 font-semibold text-red-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Please fix the following before sending:</span>
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a
                          href={`#contact-${field}`}
                          className="underline hover:text-white"
                        >
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-botcheck">Leave this blank</label>
                <input
                  id="contact-botcheck"
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  value={fields.botcheck}
                  onChange={(e) =>
                    setFields((prev) => ({ ...prev, botcheck: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-brand-text-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your Name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    value={fields.name}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="min-h-[48px] w-full rounded-lg border border-white/10 bg-brand-input px-3.5 py-3 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:min-h-[44px] md:py-2.5 md:text-sm"
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-brand-text-secondary"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    placeholder="Your Email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    value={fields.email}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="min-h-[48px] w-full rounded-lg border border-white/10 bg-brand-input px-3.5 py-3 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:min-h-[44px] md:py-2.5 md:text-sm"
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1 text-xs text-red-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-brand-text-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project Inquiry / Freelance Website"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "err-subject" : undefined}
                  value={fields.subject}
                  onChange={(e) =>
                    setFields((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  className="min-h-[48px] w-full rounded-lg border border-white/10 bg-brand-input px-3.5 py-3 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:min-h-[44px] md:py-2.5 md:text-sm"
                />
                {errors.subject && (
                  <p id="err-subject" className="mt-1 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-brand-text-secondary"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your website, timeline, and goals..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  value={fields.message}
                  onChange={(e) =>
                    setFields((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full rounded-lg border border-white/10 bg-brand-input px-3.5 py-3 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:py-2.5 md:text-sm"
                />
                {errors.message && (
                  <p id="err-message" className="mt-1 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Google reCAPTCHA v2 Checkbox (rendered when NEXT_PUBLIC_RECAPTCHA_SITE_KEY is configured) */}
              {RECAPTCHA_SITE_KEY && (
                <div id="contact-recaptcha" className="pt-1">
                  <div
                    ref={recaptchaContainerRef}
                    className="min-h-[78px] overflow-x-auto"
                  />
                  {errors.recaptcha && (
                    <p id="err-recaptcha" className="mt-1 text-xs text-red-300">
                      {errors.recaptcha}
                    </p>
                  )}
                </div>
              )}

              <MagneticButton className="block w-full" strength={0.18}>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent-btn px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-all duration-200 hover:bg-brand-accent-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 md:min-h-[48px] md:rounded-lg md:py-3"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </MagneticButton>

              {status !== "idle" && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2 rounded-lg border p-3 text-xs ${
                    status === "error"
                      ? "border-red-500/40 bg-red-500/10 text-red-200"
                      : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {status === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </motion.div>

          {/* Right Column: Glowing Dotted Wireframe Globe */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={slideInRight}
            className="flex items-center justify-center lg:col-span-3"
          >
            <DottedGlobe />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
