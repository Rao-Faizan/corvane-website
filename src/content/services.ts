import type { FAQItem, Product } from "@/types/content";

/**
 * Local service content, sourced from "Quadgentics_Website_Content.docx"
 * (the "2. SERVICES PAGE" section, 10 services).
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
    name: "AI & Machine Learning",
    slug: "ai-machine-learning",
    tagline: "Intelligent systems that learn from your data.",
    description:
      "Intelligent AI solutions designed to improve business operations, automate processes and unlock new possibilities.",
    category: "AI & ML",
    readiness: "production-ready",
    isPublished: true,
    visual: "brain",
    challenges: [
      "Valuable data sitting unused because there's no model built around it",
      "Manual decisions that could be supported by predictive insights",
      "Uncertainty about where AI can realistically help the business",
    ],
    overview:
      "We design and build AI and machine learning solutions around specific business problems, from predictive models to intelligent systems that support decisions.",
    features: [],
    useCases: [
      { title: "Predictive models", description: "Building models that forecast outcomes from your own operational data." },
      {
        title: "Process intelligence",
        description: "Applying machine learning to processes that currently rely on manual judgement.",
      },
      { title: "AI strategy", description: "Identifying where AI can realistically improve a specific business process." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "AI & Machine Learning — Quadgentics",
    seoDescription:
      "Intelligent AI solutions designed to improve business operations, automate processes and unlock new possibilities.",
  },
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
    name: "Mobile App Development",
    slug: "mobile-app-development",
    tagline: "Apps that connect your business with its customers.",
    description:
      "User-friendly Android, iOS and cross-platform applications designed to connect businesses with their customers.",
    category: "Mobile",
    readiness: "production-ready",
    isPublished: true,
    visual: "people",
    challenges: [
      "Customers expecting a mobile experience the business doesn't yet offer",
      "A single codebase needing to work well on both Android and iOS",
      "Apps that are hard to maintain and slow to update after launch",
    ],
    overview: "We design and build Android, iOS and cross-platform apps, from the first release through ongoing updates.",
    features: [],
    useCases: [
      {
        title: "Native & cross-platform apps",
        description: "Building for Android, iOS or both, depending on your audience and budget.",
      },
      { title: "App UX", description: "Designing mobile experiences people find easy to use on the first try." },
      { title: "Releases & updates", description: "Maintaining and improving the app through app-store releases." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Mobile App Development — Quadgentics",
    seoDescription:
      "User-friendly Android, iOS and cross-platform applications designed to connect businesses with their customers.",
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
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    tagline: "Reach the right audience, measurably.",
    description: "SEO, social media marketing and digital strategies to improve your online visibility and reach.",
    category: "Marketing",
    readiness: "production-ready",
    isPublished: true,
    visual: "insights",
    challenges: [
      "A website or product that's hard for the right customers to find",
      "Social media presence with no clear strategy behind it",
      "Marketing activity with no measurable results",
    ],
    overview:
      "We plan and run SEO, social media and digital marketing strategies aimed at measurable visibility and reach, not vanity metrics.",
    features: [],
    useCases: [
      { title: "Search engine optimisation", description: "Improving how easily customers find your website in search." },
      { title: "Social media marketing", description: "Running a consistent social presence aligned with your brand." },
      { title: "Digital strategy", description: "Planning campaigns and channels around clear, measurable goals." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Digital Marketing — Quadgentics",
    seoDescription: "SEO, social media marketing and digital strategies to improve your online visibility and reach.",
  },
  {
    name: "Cloud Solutions",
    slug: "cloud-solutions",
    tagline: "Cloud infrastructure that scales with your product.",
    description: "Reliable cloud infrastructure, deployment and management solutions for modern digital products.",
    category: "Infrastructure",
    readiness: "production-ready",
    isPublished: true,
    visual: "workflow",
    challenges: [
      "Infrastructure that works for a prototype but not for real traffic",
      "Manual deployments with no consistent, repeatable process",
      "Uncertainty about cloud costs and security configuration",
    ],
    overview:
      "We set up and manage the cloud infrastructure behind modern digital products: hosting, deployment pipelines, scaling and security.",
    features: [],
    useCases: [
      { title: "Hosting & deployment", description: "Setting up reliable hosting and a repeatable deployment process." },
      { title: "Scaling", description: "Configuring infrastructure to handle growth in traffic and data." },
      { title: "Security & reliability", description: "Applying security best practice and monitoring for uptime." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Cloud Solutions — Quadgentics",
    seoDescription: "Reliable cloud infrastructure, deployment and management solutions for modern digital products.",
  },
  {
    name: "Content Creation & AI Video",
    slug: "content-creation",
    tagline: "Creative content that tells your story.",
    description: "Creative content, promotional visuals and AI-powered videos for digital platforms and marketing campaigns.",
    category: "Content",
    readiness: "production-ready",
    isPublished: true,
    visual: "vision",
    challenges: [
      "Marketing campaigns that need fresh visuals faster than a traditional production process allows",
      "Promotional content that doesn't match the brand's visual identity",
      "Video production that's too costly or slow for regular content needs",
    ],
    overview:
      "We produce creative content and AI-powered video for digital platforms and marketing campaigns, aligned with your brand.",
    features: [],
    useCases: [
      { title: "Promotional visuals", description: "Creative assets for campaigns, launches and social platforms." },
      { title: "AI-powered video", description: "Using AI video tools to produce content faster for recurring campaigns." },
      { title: "Content planning", description: "Planning content around your marketing calendar and brand guidelines." },
    ],
    integrations: [],
    screenshots: [],
    deployment: [],
    faq: sharedFaq,
    seoTitle: "Content Creation & AI Video — Quadgentics",
    seoDescription:
      "Creative content, promotional visuals and AI-powered videos for digital platforms and marketing campaigns.",
  },
];
