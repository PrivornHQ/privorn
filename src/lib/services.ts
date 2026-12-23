export type Service = {
  slug: string;
  title: string;
  short: string;
  detail: string;
  points: string[];
  glyph: string;
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short: "We design and develop software solutions tailored to specific business needs.",
    detail:
      "We build systems around your operation instead of forcing your operation around software. From discovery to deployment, we deliver maintainable platforms your team can rely on.",
    points: [
      "Requirement discovery and technical planning",
      "Web-based business systems and internal tools",
      "Long-term maintenance and support",
    ],
    glyph: "size-4 border-2 border-current rounded-sm",
  },
  {
    slug: "websites-and-web-applications",
    title: "Websites & Web Applications",
    short: "We build professional websites and powerful web-based applications.",
    detail:
      "Fast, accessible and search-friendly websites, plus complex web applications engineered to perform at scale with clean, modern interfaces.",
    points: [
      "Corporate websites and landing pages",
      "Customer portals and dashboards",
      "Performance, SEO and accessibility",
    ],
    glyph: "size-4 border-b-2 border-r-2 border-current",
  },
  {
    slug: "ai-and-chatbots",
    title: "AI & Chatbots",
    short: "We create intelligent AI solutions and chatbots that improve engagement.",
    detail:
      "We apply AI where it produces measurable results: support automation, document understanding, intelligent search and assistants trained on your own content.",
    points: [
      "Customer support and sales chatbots",
      "Document and knowledge assistants",
      "AI features inside existing products",
    ],
    glyph: "size-4 border-2 border-current rounded-full",
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    short: "We automate repetitive processes and workflows so teams operate efficiently.",
    detail:
      "Manual, repeated work is mapped, streamlined and automated — reducing errors, cutting turnaround times and freeing your team for higher-value work.",
    points: [
      "Workflow and approval automation",
      "Automated reporting and notifications",
      "Data synchronization between systems",
    ],
    glyph: "w-4 h-0.5 bg-current",
  },
  {
    slug: "system-integration",
    title: "System Integration",
    short: "We connect software, APIs, payment platforms, and business tools.",
    detail:
      "We make disconnected tools behave like one system, with reliable data flow, secure authentication and monitoring across every connected service.",
    points: [
      "Third-party and internal API integration",
      "Payment and accounting platform connections",
      "Legacy system modernization",
    ],
    glyph: "size-4 border-x-2 border-current",
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    short: "We help businesses identify, plan, and implement the right technology.",
    detail:
      "Practical guidance on architecture, tooling and roadmaps, so investment goes into technology that supports your business goals rather than trends.",
    points: [
      "Technology audits and architecture review",
      "Roadmaps and implementation planning",
      "Vendor and platform selection",
    ],
    glyph: "size-4 border-t-2 border-l-2 border-current",
  },
];
