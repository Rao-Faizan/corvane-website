export const serviceSlugs = [
  "ai-automation",
  "web-development",
  "custom-software-erp",
  "saas-development",
  "ui-ux-design",
];

export const routes = [
  "/",
  "/services",
  ...serviceSlugs.map((s) => `/services/${s}`),
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
];
