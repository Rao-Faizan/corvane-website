export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation. Services are rendered as a dropdown from service data. */
export const primaryNav: NavItem[] = [
  { label: "About & Projects", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const consultationCta: NavItem = { label: "Get Started", href: "/contact" };

/** Footer "Quick Links". */
export const companyNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/about#projects" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];
