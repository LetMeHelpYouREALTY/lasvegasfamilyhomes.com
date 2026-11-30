import { MetadataRoute } from "next";

/** Explicit AI/citation crawler allowlist (AEO) — blanket * alone is a weak signal. */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "cohere-ai",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "YouBot",
  "Diffbot",
  "CCBot",
  "Bytespider",
] as const;

/** Mutable path list — Next MetadataRoute.Robots rejects readonly tuples. */
const DISALLOW_API: string[] = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_API,
      },
      // Most-specific UA group wins and does NOT merge with * — keep /api/ blocked.
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOW_API,
      })),
    ],
    sitemap: "https://www.lasvegasfamilyhomes.com/sitemap.xml",
  };
}
