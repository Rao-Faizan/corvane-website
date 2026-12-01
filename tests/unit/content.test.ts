import { describe, expect, it } from "vitest";

import { companyNav, consultationCta, legalNav, primaryNav } from "@/content/navigation";
import { services } from "@/content/services";
import { caseStudies, siteSettings } from "@/content/site";
import { isCaseStudyPublic, isProductPublic } from "@/lib/content/rules";
import type { CaseStudy } from "@/types/content";

const unique = (values: string[]) => new Set(values).size === values.length;

describe("publication rules", () => {
  const base = services[0]!;
  it("hides unpublished and not-approved services", () => {
    expect(isProductPublic({ ...base, isPublished: false })).toBe(false);
    expect(isProductPublic({ ...base, readiness: "not-approved" })).toBe(false);
    expect(isProductPublic({ ...base, isPublished: true, readiness: "demo-ready" })).toBe(true);
  });
  it("requires written client approval for case studies", () => {
    const study = { isPublished: true, clientApproved: false } as CaseStudy;
    expect(isCaseStudyPublic(study)).toBe(false);
    expect(isCaseStudyPublic({ ...study, clientApproved: true })).toBe(true);
  });
});

describe("content integrity", () => {
  it("has unique slugs", () => {
    expect(unique(services.map((s) => s.slug))).toBe(true);
  });

  // Guardrail from the brief: never advertise unverified capabilities.
  it("services carry no feature, integration, deployment, screenshot or video claims until verified", () => {
    for (const s of services) {
      expect(s.features, s.slug).toHaveLength(0);
      expect(s.integrations, s.slug).toHaveLength(0);
      expect(s.deployment, s.slug).toHaveLength(0);
      expect(s.screenshots, s.slug).toHaveLength(0);
      expect(s.demoVideo, s.slug).toBeUndefined();
    }
  });

  it("publishes no case study without client approval", () => {
    for (const c of caseStudies) if (c.isPublished) expect(c.clientApproved, c.slug).toBe(true);
  });

  it("never ships placeholder contact details", () => {
    const values = [siteSettings.contactEmail, siteSettings.contactPhone, siteSettings.address].filter(Boolean).join(" ");
    expect(values).not.toMatch(/example\.|lorem|xxx|123-456|placeholder/i);
  });

  it("navigation targets are known routes", () => {
    const routes = new Set(["/", "/services", "/about", "/contact", "/privacy-policy", "/terms"]);
    for (const item of [...primaryNav, ...companyNav, ...legalNav, consultationCta]) {
      expect(routes.has(item.href.split("?")[0]!.split("#")[0]!), item.href).toBe(true);
    }
  });
});
