export interface ServicePillar {
  slug: 'growth-marketing' | 'digital-products' | 'ai-automation';
  number: string;
  shortTitle: string;
  title: string;
  homeSummary: string;
  ctaLabel: string;
  eyebrow: string;
  headline: string;
  intro: string;
  clientProblem: string;
  deliverables: string[];
  approach: string[];
  nextSteps: string;
  visualType: 'growth-svg' | 'photo' | 'systems-svg';
  visualSrc: string;
  visualAlt: string;
  visualCaption: string;
  visualDecorative: boolean;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServicePillar[] = [
  {
    slug: 'growth-marketing',
    number: '01',
    shortTitle: 'Growth marketing',
    title: 'Grow demand.',
    homeSummary:
      'Plan campaigns, improve discoverability, build better customer journeys and measure what matters. Includes digital strategy, SEO/local SEO, paid search/social, content/social, email, analytics and CRO.',
    ctaLabel: 'Explore growth marketing',
    eyebrow: '01 / Demand generation',
    headline: 'Grow demand with measurable channel discipline.',
    intro:
      'We connect search visibility, paid acquisition, social content and conversion tracking so marketing effort compounds instead of fragmenting across disconnected vendors.',
    clientProblem:
      'Many growing teams run ads, post on social and update their site in silos—making it hard to see which channel actually drives qualified enquiries.',
    deliverables: [
      'Digital growth strategy and channel prioritization',
      'Technical, on-page and local SEO',
      'Paid search and paid social campaign management',
      'Social media and editorial content planning',
      'Email lifecycle communication',
      'Analytics instrumentation and conversion rate optimization (CRO)',
    ],
    approach: [
      'Audit existing search visibility, analytics tracking and enquiry paths before increasing spend.',
      'Align messaging across ads, landing pages and social channels around a single buyer action.',
      'Review channel performance against qualified enquiries rather than vanity impressions.',
    ],
    nextSteps:
      'Share your current website, active channels and primary market. We will propose a focused diagnostic before recommending ongoing retainers.',
    visualType: 'growth-svg',
    visualSrc: '/assets/graphics/growth-pattern.svg',
    visualAlt: '',
    visualCaption: 'Capability illustration · Conceptual growth trajectory',
    visualDecorative: true,
    faqs: [
      {
        q: 'Do you manage both organic search and paid campaigns?',
        a: 'Yes. SEO, local search, paid search and paid social are planned together so landing pages and messaging reinforce each other.',
      },
      {
        q: 'How is performance reported?',
        a: 'Reporting focuses on agreed lead, traffic and conversion metrics configured in your own analytics property—never vanity screenshots.',
      },
    ],
  },
  {
    slug: 'digital-products',
    number: '02',
    shortTitle: 'Digital products',
    title: 'Build digital experiences.',
    homeSummary:
      'Create websites, e-commerce experiences and applications that are practical to use and ready to grow. Includes websites, landing pages, CMS, commerce, custom web/mobile apps and API/payment integrations.',
    ctaLabel: 'Explore digital products',
    eyebrow: '02 / Web & application engineering',
    headline: 'Build digital experiences that load fast and convert clearly.',
    intro:
      'From focused marketing websites and online storefronts to custom web applications and integrations, we design and engineer products people can actually use.',
    clientProblem:
      'Slow templates, unclear navigation and brittle integrations quietly leak demand that your marketing team worked hard to earn.',
    deliverables: [
      'Custom marketing websites and campaign landing pages',
      'E-commerce storefronts and product discovery UX',
      'CMS setup for straightforward team editing',
      'Custom web and mobile application development',
      'Payment gateway, CRM and third-party API integrations',
    ],
    approach: [
      'Start with information architecture, content hierarchy and mobile usability before visual polish.',
      'Build clean, semantic, accessible frontends with measurable Core Web Vitals.',
      'Document architecture, hosting and handoff so your team owns the codebase.',
    ],
    nextSteps:
      'Tell us whether you need a new website, an e-commerce rebuild or a custom application, and what systems it needs to connect with.',
    visualType: 'photo',
    visualSrc: '/assets/photos/working-detail.webp',
    visualAlt: 'Hands using a laptop at a white desk with a plant',
    visualCaption: 'Illustrative editorial photo · Not client work',
    visualDecorative: false,
    faqs: [
      {
        q: 'Can you integrate with our existing CRM or payment provider?',
        a: 'Yes. API and payment gateway integrations are scoped alongside the product build so data flows reliably from day one.',
      },
      {
        q: 'Will our team be able to update content after launch?',
        a: 'Yes. We structure content and CMS collections cleanly so routine updates do not require developer intervention.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    number: '03',
    shortTitle: 'AI automation',
    title: 'Automate the repeated.',
    homeSummary:
      'Connect workflows, help respond to enquiries and reduce manual handoffs where appropriate. Includes AI agents/chatbots, WhatsApp lead routing, CRM integrations, document/data processing, voice AI and API automation.',
    ctaLabel: 'Explore AI automation',
    eyebrow: '03 / Intelligent workflows',
    headline: 'Automate repeated handoffs with clear human oversight.',
    intro:
      'Practical workflow automation connects your enquiry channels, CRM and internal tools—removing repetitive copy-paste work while keeping people in control of customer commitments.',
    clientProblem:
      'Leads arrive across web forms, WhatsApp and email, then wait hours for manual qualification, routing and CRM entry.',
    deliverables: [
      'AI agents and bounded customer-support assistants',
      'WhatsApp lead routing and initial qualification',
      'CRM synchronization and pipeline updates',
      'Document and structured data processing workflows',
      'Voice AI and custom API automation pipelines',
    ],
    approach: [
      'Map the actual manual bottleneck first—only automate steps with clear inputs and fallback rules.',
      'Build validation, human review checkpoints and audit logs into every workflow.',
      'Test edge cases in staging before connecting live customer channels.',
    ],
    nextSteps:
      'Describe one repetitive workflow in your sales or operations process. We will outline where automation helps and where human review should stay.',
    visualType: 'systems-svg',
    visualSrc: '/assets/graphics/systems-pattern.svg',
    visualAlt: '',
    visualCaption: 'Capability illustration · Three-step systems flow',
    visualDecorative: true,
    faqs: [
      {
        q: 'Do AI workflows replace human approval on client replies?',
        a: 'Not by default. We design workflows with explicit human review and escalation paths whenever pricing, commitments or sensitive data are involved.',
      },
      {
        q: 'What channels can be connected?',
        a: 'Web enquiry forms, WhatsApp Business, email inboxes, CRMs and internal spreadsheets or databases via documented APIs.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
