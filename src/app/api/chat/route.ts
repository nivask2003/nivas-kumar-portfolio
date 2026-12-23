import { NextResponse } from "next/server";
import {
  GoogleGenAI,
  Type,
  type Content,
  type FunctionDeclaration,
  type Part,
} from "@google/genai";
import {
  buildSystemInstruction,
  getFilteredBlogPosts,
  getFilteredProjects,
} from "@/data/knowledge";
import { SITE_CONFIG } from "@/data/site";
import { CHAT_LIMITS } from "@/lib/chatConfig";
import {
  checkRateLimit,
  getClientIp,
  hasExplicitUserConsent,
  issueSessionChallenge,
  sanitizeHistory,
  sanitizeText,
  validateLeadPayload,
  verifyRecaptchaIfConfigured,
  verifySessionChallenge,
} from "@/lib/chatSecurity";
import { persistAndNotifyLead } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

const CHAT_TOOLS: FunctionDeclaration[] = [
  {
    name: "showProjects",
    description:
      "Retrieve Nivas Kumar's real portfolio projects filtered by category or stack (e.g. 'all', 'wordpress', 'travel', 'education', 'edtech', 'responsive', 'seo').",
    parameters: {
      type: Type.OBJECT,
      properties: {
        category: {
          type: Type.STRING,
          description:
            "Filter category or keyword such as 'all', 'wordpress', 'travel', 'education', 'edtech', 'bootstrap', 'seo', or 'speed'.",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "showBlogPosts",
    description:
      "Retrieve Nivas Kumar's published blog articles and guides filtered by topic (e.g. 'all', 'wordpress', 'small business', 'madurai', 'seo', 'speed', 'woocommerce').",
    parameters: {
      type: Type.OBJECT,
      properties: {
        topic: {
          type: Type.STRING,
          description:
            "Topic keyword or category such as 'all', 'wordpress', 'small business', 'madurai', 'seo', 'speed', or 'woocommerce'.",
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "saveLead",
    description:
      "Validate, save to database, and email a qualified project enquiry to Nivas Kumar ONLY AFTER presenting a summary and receiving explicit visitor confirmation.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: {
          type: Type.STRING,
          description: "Visitor's full name.",
        },
        contact: {
          type: Type.STRING,
          description: "Visitor's email address or phone/WhatsApp number.",
        },
        service: {
          type: Type.STRING,
          description:
            "Requested service (e.g., WordPress Website, WooCommerce Store, Responsive Design, Speed Optimization, SEO).",
        },
        budget: {
          type: Type.STRING,
          description: "Approximate budget mentioned by the visitor, or 'Not specified'.",
        },
        timeline: {
          type: Type.STRING,
          description: "Target launch timeline mentioned by the visitor, or 'Not specified'.",
        },
        message: {
          type: Type.STRING,
          description: "Concise summary of project requirements or notes.",
        },
        consentConfirmed: {
          type: Type.BOOLEAN,
          description:
            "Must be true ONLY if the visitor explicitly confirmed sending this summary.",
        },
      },
      required: ["name", "contact", "service", "message", "consentConfirmed"],
    },
  },
];

function encodeEvent(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`${JSON.stringify(payload)}\n`);
}

export async function GET() {
  return NextResponse.json(
    { challenge: issueSessionChallenge() },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Malformed JSON request." }, { status: 400 });
  }

  // Bot honeypot trap: humans never fill hidden hp_field / website fields.
  const honeypot =
    sanitizeText(body.hp_field, 100) || sanitizeText(body.website, 100);
  if (honeypot.length > 0) {
    return NextResponse.json({ error: "Request blocked." }, { status: 400 });
  }

  const message = sanitizeText(body.message, CHAT_LIMITS.maxMessageLength + 1);
  if (message.length === 0) {
    return NextResponse.json(
      { error: "Please enter a message before sending." },
      { status: 400 }
    );
  }
  if (message.length > CHAT_LIMITS.maxMessageLength) {
    return NextResponse.json(
      {
        error: `Message is too long (max ${CHAT_LIMITS.maxMessageLength} characters).`,
      },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rateCheck = await checkRateLimit(
    `chat:${ip}`,
    CHAT_LIMITS.rateLimitWindowMs,
    CHAT_LIMITS.rateLimitMaxRequests
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "You've reached the chat rate limit for now. Please wait a minute or use the Contact page form.",
      },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Nivas AI is temporarily offline (GEMINI_API_KEY is not configured). Please use the Contact form instead.",
      },
      { status: 503 }
    );
  }

  const history = sanitizeHistory(body.history);
  const sessionChallenge = body.challenge;
  const recaptchaToken = body.recaptchaToken;
  const consentFromButton = body.consentConfirmed === true;

  const modelName = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
  const ai = new GoogleGenAI({ apiKey });
  const systemInstruction = buildSystemInstruction();

  const contents: Content[] = [
    ...history.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    })),
    {
      role: "user",
      parts: [{ text: message }],
    },
  ];

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const maxToolRounds = 2;

        for (let round = 0; round <= maxToolRounds; round++) {
          const responseStream = await ai.models.generateContentStream({
            model: modelName,
            contents,
            config: {
              systemInstruction,
              tools: [{ functionDeclarations: CHAT_TOOLS }],
              temperature: 0.3,
              maxOutputTokens: CHAT_LIMITS.maxOutputTokens,
            },
          });

          const modelParts: Part[] = [];
          const functionCalls: Array<{
            id?: string;
            name?: string;
            args?: Record<string, unknown>;
          }> = [];

          for await (const chunk of responseStream) {
            const candidateParts = chunk.candidates?.[0]?.content?.parts;
            if (Array.isArray(candidateParts)) {
              for (const part of candidateParts) {
                const hasText =
                  typeof part.text === "string" && part.text.length > 0;
                if (part.functionCall || hasText) {
                  modelParts.push(part);
                }
                if (part.functionCall) {
                  functionCalls.push({
                    id: part.functionCall.id,
                    name: part.functionCall.name,
                    args: part.functionCall.args as
                      | Record<string, unknown>
                      | undefined,
                  });
                }
              }
            }

            if (chunk.text) {
              controller.enqueue(
                encodeEvent({ type: "text", delta: chunk.text })
              );
            }
          }

          if (functionCalls.length === 0 || round === maxToolRounds) {
            break;
          }

          contents.push({
            role: "model",
            parts: modelParts,
          });

          const toolResponseParts: Part[] = [];

          for (const call of functionCalls) {
            if (call.name === "showProjects") {
              const category =
                typeof call.args?.category === "string"
                  ? call.args.category
                  : "all";
              const projects = getFilteredProjects(category);

              controller.enqueue(
                encodeEvent({ type: "projects", projects })
              );

              toolResponseParts.push({
                functionResponse: {
                  ...(call.id ? { id: call.id } : {}),
                  name: "showProjects",
                  response: {
                    ok: true,
                    count: projects.length,
                    projects: projects.map((p) => ({
                      title: p.title,
                      domain: p.domain,
                      category: p.category,
                      tags: p.tags,
                      caseStudyPath: p.caseStudyPath,
                      url: p.url,
                    })),
                  },
                },
              });
            } else if (call.name === "showBlogPosts") {
              const topic =
                typeof call.args?.topic === "string" ? call.args.topic : "all";
              const blogs = getFilteredBlogPosts(topic);

              controller.enqueue(encodeEvent({ type: "blogs", blogs }));

              toolResponseParts.push({
                functionResponse: {
                  ...(call.id ? { id: call.id } : {}),
                  name: "showBlogPosts",
                  response: {
                    ok: true,
                    count: blogs.length,
                    blogs: blogs.map((b) => ({
                      title: b.title,
                      path: b.path,
                      category: b.category,
                      readTime: b.readTime,
                      publishedAt: b.publishedAt,
                      tags: b.tags,
                    })),
                  },
                },
              });
            } else if (call.name === "saveLead") {
              let resultPayload: Record<string, unknown>;

              if (!verifySessionChallenge(sessionChallenge)) {
                resultPayload = {
                  ok: false,
                  error:
                    "Session challenge verification failed or expired. Please reload the chat or use /contact.",
                };
              } else if (!hasExplicitUserConsent(message, consentFromButton)) {
                controller.enqueue(
                  encodeEvent({
                    type: "consent_needed",
                    summary: call.args ?? {},
                  })
                );
                resultPayload = {
                  ok: false,
                  error:
                    "Visitor consent has not been confirmed yet. Show the enquiry summary and ask the visitor to confirm before saving.",
                };
              } else {
                const captchaCheck = await verifyRecaptchaIfConfigured(
                  recaptchaToken
                );
                if (!captchaCheck.ok) {
                  resultPayload = {
                    ok: false,
                    error: captchaCheck.error || "Bot verification failed.",
                  };
                } else {
                  const validated = validateLeadPayload(call.args);
                  if (!validated.valid || !validated.data) {
                    resultPayload = {
                      ok: false,
                      error:
                        validated.error ||
                        "Missing or invalid required lead details.",
                    };
                  } else {
                    const leadLimit = await checkRateLimit(
                      `lead:${ip}`,
                      CHAT_LIMITS.leadLimitWindowMs,
                      CHAT_LIMITS.leadLimitMaxRequests
                    );
                    if (!leadLimit.allowed) {
                      resultPayload = {
                        ok: false,
                        error: `Hourly lead limit reached. Please use ${SITE_CONFIG.email} or the /contact form.`,
                      };
                    } else {
                      const saveResult = await persistAndNotifyLead(
                        validated.data
                      );
                      if (saveResult.ok) {
                        controller.enqueue(
                          encodeEvent({
                            type: "lead_saved",
                            lead: {
                              name: validated.data.name,
                              contact: validated.data.contactRaw,
                              service: validated.data.service,
                            },
                          })
                        );
                        resultPayload = {
                          ok: true,
                          message:
                            "Lead validated, stored cleanly, and emailed to Nivas Kumar.",
                        };
                      } else {
                        controller.enqueue(
                          encodeEvent({
                            type: "lead_error",
                            error:
                              saveResult.error ||
                              "Lead could not be saved automatically.",
                          })
                        );
                        resultPayload = {
                          ok: false,
                          error:
                            saveResult.error ||
                            "Lead delivery failed on the server. Direct visitor to /contact.",
                        };
                      }
                    }
                  }
                }
              }

              toolResponseParts.push({
                functionResponse: {
                  ...(call.id ? { id: call.id } : {}),
                  name: "saveLead",
                  response: resultPayload,
                },
              });
            }
          }

          contents.push({
            role: "user",
            parts: toolResponseParts,
          });
        }

        controller.enqueue(encodeEvent({ type: "done" }));
        controller.close();
      } catch (err) {
        console.error("Nivas AI route error:", err);
        const status =
          typeof err === "object" &&
          err !== null &&
          "status" in err &&
          typeof (err as { status?: unknown }).status === "number"
            ? (err as { status: number }).status
            : undefined;
        const devHint =
          process.env.NODE_ENV !== "production" && status
            ? ` (Gemini status ${status} — check terminal logs / .env.local)`
            : "";
        const friendlyError =
          status === 429
            ? `Nivas AI is busy right now (rate limit). Please wait a moment or use the Contact form.${devHint}`
            : `Sorry, Nivas AI ran into a temporary issue. Please use the Contact form or email nivask457@gmail.com.${devHint}`;

        controller.enqueue(
          encodeEvent({
            type: "error",
            error: friendlyError,
          })
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
