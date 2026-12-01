import type { CaseStudy, SiteSettings } from "@/types/content";

/**
 * Global settings, sourced from "Quadgentics_Website_Content.docx".
 */
export const siteSettings: SiteSettings = {
  companyName: "Quadgentics",
  tagline: "We Build for the Future.",
  description:
    "Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions through AI, software development, automation and creative design.",
  contactEmail: "info@quadgentics.com",
  contactPhone: "+92 310 2104511",
  address: "Office 402, Business Center, Shahrah-e-Faisal, Karachi, Pakistan",
  social: [],
  markets: ["Pakistan"],
};

/**
 * Case studies: publish ONLY with written client approval (`clientApproved`).
 * No real projects, images or case studies have been approved yet — the brief
 * explicitly says not to publish placeholder projects.
 */
export const caseStudies: CaseStudy[] = [];
