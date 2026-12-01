/**
 * GROQ projections that produce exactly the shapes in `src/types/content.ts`.
 * Keep in sync with `sanity/schemas/*`.
 */

const serviceProjection = `{
  name, "slug": slug.current, tagline, description, category, readiness, isPublished, visual,
  "challenges": coalesce(challenges, []), overview,
  "features": coalesce(features[]{title, description}, []),
  "useCases": coalesce(useCases[]{title, description}, []),
  "integrations": coalesce(integrations, []),
  "screenshots": coalesce(screenshots[]{
    "src": asset->url, alt, caption,
    "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height
  }, []),
  "demoVideo": demoVideo,
  "deployment": coalesce(deployment, []),
  "faq": coalesce(faq[]->{question, answer}, []),
  seoTitle, seoDescription
}`;

export const SERVICES_QUERY = `*[_type == "service"] | order(orderRank asc, name asc) ${serviceProjection}`;

export const CASE_STUDIES_QUERY = `*[_type == "caseStudy"] | order(publishedAt desc) {
  title, "slug": slug.current, client, industry, summary, challenge, solution, outcome,
  "productsUsed": coalesce(productsUsed[]->slug.current, []),
  clientApproved, isPublished, publishedAt, seoTitle, seoDescription
}`;

export const SETTINGS_QUERY = `*[_type == "siteSettings"][0] {
  companyName, tagline, description, contactEmail, contactPhone, address,
  "social": coalesce(social[]{label, href}, []),
  "markets": coalesce(markets, [])
}`;
