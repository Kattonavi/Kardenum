import type { MetadataRoute } from "next";
import { buildRobots } from "@/lib/seo/robots";

// Closed, it blocks everything; open, it lets everything in and names the crawlers of AI search (src/lib/seo/robots.ts).
export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}
