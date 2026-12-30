export interface ServicePillar {
  slug: 'growth-marketing' | 'digital-products' | 'ai-automation';
  number: string;
  shortTitle: string;
  title: string;
  homeSummary: string;
  deliverables: string[];
  approach: string[];
  nextSteps: string;
  faqs: { q: string; a: string }[];
}
export const SERVICES: ServicePillar[] = [
  {
    slug: 'growth-marketing',
    number: '01',
    shortTitle: 'Growth marketing',
    title: 'Help customers find us.',
    homeSummary:
      'Start with what people search for. Connect the words in an ad or search result to a page that answers the same question.',
    deliverables: [
      'Search and local SEO',
      'Paid search and social campaigns',
      'Content and social media planning',
      'Email marketing',
      'Analytics and conversion testing',
    ],
    approach: [
      'Check how people find the site and where enquiries start.',
      'Choose one audience and match the landing page to their search.',
      'Compare qualified enquiries across channels before changing spend.',
    ],
    nextSteps:
      'For a first conversation, bring your current website and the market you want to reach.',
    faqs: [
      {
        q: 'How do search and paid campaigns fit together?',
        a: 'Search terms can guide both the content on a page and the ads that lead to it. Separate channel reporting helps show which visits become enquiries.',
      },
      {
        q: 'What would we measure?',
        a: 'For a local service, a useful starting point might be completed enquiry forms and the share that become relevant conversations.',
      },
    ],
  },
  {
    slug: 'digital-products',
    number: '02',
    shortTitle: 'Digital products',
    title: 'Build a website or app.',
    homeSummary:
      'Map the steps from a first visit to a purchase, booking or enquiry. Design the screens and connect the systems that support each step.',
    deliverables: [
      'Websites and landing pages',
      'E-commerce storefronts',
      'Content management systems',
      'Web and mobile apps',
      'Payment and API integrations',
    ],
    approach: [
      'Identify the most frequent customer tasks and what the team needs to edit.',
      'Prototype a complete journey on mobile and desktop.',
      'Test the approved build with realistic content, including errors and empty states.',
    ],
    nextSteps:
      'Bring a task customers struggle with and a list of systems the product needs to connect to.',
    faqs: [
      {
        q: 'Can we keep our payment provider?',
        a: 'That depends on the platform, its integration options and the checkout requirements. Check compatibility before deciding on a rebuild.',
      },
      {
        q: 'Who can edit pages after launch?',
        a: 'A CMS can give your team control over selected fields. Specify who needs editing access and which changes require review.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    number: '03',
    shortTitle: 'AI automation',
    title: 'Route enquiries to the right person.',
    homeSummary:
      'Connect incoming messages to the tools your team uses. Define which details to check, where to send a request and who should approve a reply.',
    deliverables: [
      'WhatsApp enquiry routing',
      'AI assistants and chatbots',
      'CRM updates',
      'Document processing',
      'Voice AI and API automation',
    ],
    approach: [
      'Trace one repetitive task from the original message to the final record.',
      'Define approval points and the fallback for a missing or ambiguous detail.',
      'Test with sample messages before connecting a live channel.',
    ],
    nextSteps: 'Describe one manual handoff and the decisions a person needs to keep making.',
    faqs: [
      {
        q: 'Who approves a reply?',
        a: 'In the proposed example, a studio lead reviews the draft. Your team can define which actions need approval.',
      },
      {
        q: 'What happens if information is missing?',
        a: 'The workflow can ask for the missing detail or route the request to a person for review.',
      },
    ],
  },
];
