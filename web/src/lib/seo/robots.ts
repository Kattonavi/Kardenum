import type { MetadataRoute } from "next";
import { absoluteUrl } from "../../routes";
import { type Env, isSiteIndexable } from "../indexing";

/**
 * The crawlers of AI search that the open site names and lets in (spec 014, RF-81): the ones that
 * fetch a page to answer a question and link back to it. They are already covered by "*"; naming
 * them says it on purpose, and keeps them in if a rule for another kind of crawler is ever added.
 */
export const AI_SEARCH_CRAWLERS = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"] as const;

/**
 * robots.txt follows the indexing guard: closed, it turns every crawler away and names no
 * sitemap; open, it lets everything in, names the crawlers of AI search and points to the sitemap.
 */
export function buildRobots(env: Env = process.env): MetadataRoute.Robots {
  if (!isSiteIndexable(env)) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: [...AI_SEARCH_CRAWLERS], allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml", env),
  };
}
