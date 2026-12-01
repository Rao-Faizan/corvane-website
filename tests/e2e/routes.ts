export const serviceSlugs = [
  "ai-machine-learning",
  "ai-automation",
  "web-development",
  "mobile-app-development",
  "custom-software-erp",
  "saas-development",
  "ui-ux-design",
  "digital-marketing",
  "cloud-solutions",
  "content-creation",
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
