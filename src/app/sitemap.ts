import type { MetadataRoute } from "next";

import { getCaseStudies, getServices } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-url";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy-policy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

/** Only published, public content is listed (filtering lives in lib/content). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, studies] = await Promise.all([getServices(), getCaseStudies()]);
  return [
    ...staticRoutes.map((r) => ({ url: absoluteUrl(r.path), priority: r.priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), priority: 0.8 })),
    ...studies.map((s) => ({ url: absoluteUrl(`/projects/${s.slug}`), lastModified: s.publishedAt, priority: 0.6 })),
  ];
}
