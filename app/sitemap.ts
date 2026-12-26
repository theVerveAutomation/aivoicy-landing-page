import type { MetadataRoute } from "next";
import { agents } from "@/data/agents";
import { industries } from "@/data/industries";
import { SITE } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/agents", "/industries", "/how-it-works", "/contact", ...agents.map((a) => `/agents/${a.slug}`), ...industries.map((i) => `/industries/${i.slug}`)].map((p) => ({ url: SITE + p }));
}
