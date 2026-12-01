import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { services as localServices } from "@/content/services";
import { caseStudies as localCaseStudies, siteSettings as localSettings } from "@/content/site";
import { isSanityConfigured, sanityQuery } from "@/lib/cms/sanity";
import type { CaseStudy, Product, SiteSettings } from "@/types/content";

import { CASE_STUDIES_QUERY, SERVICES_QUERY, SETTINGS_QUERY } from "./queries";
import { isCaseStudyPublic, isProductPublic } from "./rules";

/**
 * Content repository. Pages call ONLY these functions.
 * Source: Sanity when configured, otherwise the local typed content.
 * If Sanity is configured but unreachable, the error is logged and local
 * content is served so the site stays up.
 */
async function load<T>(query: string, fallback: T, tag: string): Promise<T> {
  "use cache";
  cacheLife("hours");
  cacheTag(tag);

  if (!isSanityConfigured()) return fallback;
  try {
    const result = await sanityQuery<T | null>(query);
    return result ?? fallback;
  } catch (error) {
    console.error(`[content] Sanity fetch failed for "${tag}", serving local content.`, error);
    return fallback;
  }
}

export async function getServices(): Promise<Product[]> {
  const all = await load(SERVICES_QUERY, localServices, "services");
  return all.filter(isProductPublic);
}

export async function getService(slug: string): Promise<Product | undefined> {
  return (await getServices()).find((p) => p.slug === slug);
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const all = await load(CASE_STUDIES_QUERY, localCaseStudies, "caseStudies");
  return all.filter(isCaseStudyPublic);
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await getCaseStudies()).find((c) => c.slug === slug);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return load(SETTINGS_QUERY, localSettings, "settings");
}
