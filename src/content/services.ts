import type { FAQItem, Product } from "@/types/content";

/**
 * Local service content, sourced from "Quadgentics_Website_Content.docx"
 * (the "2. SERVICES PAGE" section). Mobile App Development, Digital
 * Marketing, Cloud Solutions, AI & Machine Learning and Content Creation &
 * AI Video were removed at the client's request.
 *
 * The brief gives one line per service; the copy below expands on that to
 * describe the general business area each one covers, not specific verified
 * claims — the brief's own publishing note says not to publish unapproved
 * claims. `features`, `integrations`, `deployment` and `screenshots` stay
 * EMPTY until real, approved material exists; the matching sections hide
 * automatically.
 */

const sharedFaq: FAQItem[] = [
  {
    question: "How do we get started?",
    answer:
      "Reach out through the contact form and we'll arrange a short call to understand your goals before proposing an approach.",
  },
  {
    question: "Can this be tailored to our specific requirements?",
    answer:
      "Yes. Every engagement starts with a discovery conversation, and the work is scoped around what you actually need before development begins.",
  },
  {
    question: "Do you work with businesses outside Pakistan?",
    answer: "We're based in Karachi, Pakistan, and work with startups and organisations locally and remotely.",
  },
];

export const services: Product[] = [
  {
    name: "AI Automation",
    slug: "ai-automation",
    tagline: "Automate repetitive work, one workflow at a time.",
    description: "Automate repetitive tasks through AI agents, WhatsApp bots, chatbots and smart business workflows.",
    category: "Automation",
    readiness: "production-ready",
    isPublished: true,
    visual: "workflow",
    challenges: [
      "Repetitive manual tasks that consume hours of staff time every week",
      "Customer messages going unanswered outside office hours",
      "Business software that works in isolation instead of talking to each other",
    ],
    overview:
      "We build AI automation around WhatsApp bots, chatbots and AI agents that handle repetitive work and smart business workflows.",
    features: [],
    useCases: [
      { title: "WhatsApp & chatbots", description: "Automated customer interaction that answers questions and qualifies leads." },
      { title: "AI agents", description: "Agents that carry out defined, repeatable tasks across your business workflows." },
      { title: "Workflow automation", description: "Automating the repetitive steps between your tools and teams." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "AI Automation — Quadgentics",
    seoDescription: "Automate repetitive tasks through AI agents, WhatsApp bots, chatbots and smart business workflows.",
  },
  {
    name: "Web Development",
    slug: "web-development",
    tagline: "High-performance websites and web apps, built to scale.",
    description: "Modern, responsive and high-performance websites and web applications built around your business needs.",
    category: "Development",
    readiness: "production-ready",
    isPublished: true,
    visual: "docs",
    challenges: [
      "Websites that look dated or load slowly on mobile devices",
      "Custom functionality that off-the-shelf website builders can't support",
      "Platforms that can't keep up as traffic and complexity grow",
    ],
    overview:
      "Our web development covers marketing sites, web applications and the custom functionality behind them, built with modern frameworks and a scalable architecture.",
    features: [],
    useCases: [
      {
        title: "Marketing & business websites",
        description: "Fast, responsive websites that represent your brand clearly across devices.",
      },
      { title: "Web applications", description: "Custom web apps built around your workflows rather than a generic template." },
      { title: "Ongoing iteration", description: "Websites built to be extended as your product and content needs grow." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Web Development — Quadgentics",
    seoDescription:
      "Modern, responsive and high-performance websites and web applications built around your business needs.",
  },
  {
    name: "Custom Software & ERP Solutions",
    slug: "custom-software-erp",
    tagline: "Software built around how your business actually works.",
    description: "Tailored software, ERP systems and business management solutions that simplify everyday operations.",
    category: "ERP & Custom",
    readiness: "production-ready",
    isPublished: true,
    visual: "sales",
    challenges: [
      "Processes that are forced to fit generic, off-the-shelf software",
      "Spreadsheets and manual workarounds standing in for a real system",
      "Business management needs too specific to fit any one category of product",
    ],
    overview:
      "We design and build custom software and ERP systems around your specific processes, replacing manual workarounds with a real system.",
    features: [],
    useCases: [
      {
        title: "Business management systems",
        description: "ERP-style systems that bring operations, inventory or resources into one place.",
      },
      { title: "Process-specific software", description: "Software built around a workflow that is unique to your business." },
      { title: "Internal tools", description: "Replacing spreadsheets and manual processes with purpose-built internal tools." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Custom Software & ERP Solutions — Quadgentics",
    seoDescription: "Tailored software, ERP systems and business management solutions that simplify everyday operations.",
  },
  {
    name: "SaaS Development",
    slug: "saas-development",
    tagline: "SaaS platforms built for growth, from idea to launch.",
    description: "Scalable software-as-a-service platforms designed to support growing businesses and digital products.",
    category: "SaaS",
    readiness: "production-ready",
    isPublished: true,
    visual: "insights",
    challenges: [
      "An idea for a SaaS product with no clear technical plan to build it",
      "Early products that aren't structured to support multiple customers",
      "Limited in-house engineering capacity to take a product from concept to launch",
    ],
    overview:
      "Our SaaS engineering covers product architecture, multi-tenant systems and the ongoing development needed to take a SaaS idea to a live, scalable platform.",
    features: [],
    useCases: [
      {
        title: "Product architecture",
        description: "Planning a SaaS platform's data model, tenancy and scaling approach before development starts.",
      },
      { title: "MVP development", description: "Building a focused first version to validate the product with real users." },
      { title: "Platform growth", description: "Extending an existing SaaS product with new features as it grows." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "SaaS Development — Quadgentics",
    seoDescription:
      "Scalable software-as-a-service platforms designed to support growing businesses and digital products.",
  },
  {
    name: "UI/UX & Graphic Design",
    slug: "ui-ux-design",
    tagline: "Visual design that makes your brand stand out.",
    description: "Professional interfaces, brand identities and creative visuals that make your business stand out.",
    category: "Design",
    readiness: "production-ready",
    isPublished: true,
    visual: "vision",
    challenges: [
      "Inconsistent visuals across the website, product and marketing materials",
      "A brand identity that doesn't reflect where the business is headed",
      "Interfaces that are functional but not easy or pleasant to use",
    ],
    overview:
      "Our design work spans brand identity, marketing creative and product interfaces, kept consistent across every surface your customers see.",
    features: [],
    useCases: [
      { title: "Brand identity", description: "Logos, colour systems and visual guidelines that give a business a consistent look." },
      { title: "UI design", description: "Interface design for websites and apps, focused on clarity and usability." },
      { title: "Marketing creative", description: "Graphics for campaigns, social media and promotional material." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "UI/UX & Graphic Design — Quadgentics",
    seoDescription: "Professional interfaces, brand identities and creative visuals that make your business stand out.",
  },
];
