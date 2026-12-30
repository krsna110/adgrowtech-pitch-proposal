export type WorkCategory =
  | 'growth-marketing'
  | 'digital-products'
  | 'brand-content';

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  sector: string;
  categories: WorkCategory[];
  categoryLabels: string[];
  publicScope: string;
  summary: string;
  scopeItems: string[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  status: 'published';
  sourceNote: string;
  featured: boolean;
}

export const WORK_CATEGORIES: { id: 'all' | WorkCategory; label: string }[] = [
  { id: 'all', label: 'All engagements' },
  { id: 'growth-marketing', label: 'Growth & search' },
  { id: 'digital-products', label: 'Web & commerce' },
  { id: 'brand-content', label: 'Social & brand' },
];

export const CASES: CaseStudy[] = [
  {
    slug: 'homely-decor',
    index: '01',
    title: 'Homely Decor',
    sector: 'Interior & Home',
    categories: ['digital-products'],
    categoryLabels: ['Website development', 'E-commerce UX'],
    publicScope: 'Website development and e-commerce UX',
    summary:
      'Digital storefront and browsing experience structured for home and interior product discovery.',
    scopeItems: [
      'Website architecture and storefront layout',
      'E-commerce navigation and product presentation UX',
      'Responsive storefront templates across desktop and mobile',
    ],
    relatedServiceSlug: 'digital-products',
    relatedServiceLabel: 'Digital products',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: true,
  },
  {
    slug: 'janta-kumari',
    index: '02',
    title: 'Janta Kumari',
    sector: 'Fashion & Lifestyle',
    categories: ['brand-content', 'growth-marketing'],
    categoryLabels: ['Social media', 'Content', 'Brand identity'],
    publicScope: 'Social media, content and brand identity',
    summary:
      'Coordinated social presence, visual content direction and brand identity alignment for a fashion and lifestyle label.',
    scopeItems: [
      'Brand identity and visual tone',
      'Social media content planning and creative direction',
      'Consistent channel presence across social touchpoints',
    ],
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: true,
  },
  {
    slug: 'frozen-bottle',
    index: '03',
    title: 'Frozen Bottle',
    sector: 'Food & Beverage',
    categories: ['growth-marketing'],
    categoryLabels: ['Analytics', 'Search visibility'],
    publicScope: 'Analytics and search visibility',
    summary:
      'Search discoverability and measurement setup supporting a multi-outlet food and beverage brand.',
    scopeItems: [
      'Search visibility structure and local discovery alignment',
      'Analytics instrumentation and reporting hygiene',
      'Channel performance tracking framework',
    ],
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: true,
  },
  {
    slug: 'design-aspirants',
    index: '04',
    title: 'Design Aspirants',
    sector: 'Education',
    categories: ['growth-marketing', 'digital-products'],
    categoryLabels: ['Search visibility', 'Social media', 'Web presence'],
    publicScope: 'Search visibility, social media and web presence',
    summary:
      'Connected web presence, search visibility and social communication for an education-focused institution.',
    scopeItems: [
      'Search visibility and foundational SEO structure',
      'Social media communication and student outreach',
      'Web presence alignment',
    ],
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: false,
  },
  {
    slug: 'palm-leylines',
    index: '05',
    title: 'Palm Leylines',
    sector: 'Real Estate / Lifestyle',
    categories: ['brand-content', 'growth-marketing'],
    categoryLabels: ['Social media', 'Content strategy'],
    publicScope: 'Social media and content strategy',
    summary:
      'Editorial content strategy and social media execution tailored to real estate and lifestyle positioning.',
    scopeItems: [
      'Audience-focused content strategy',
      'Social media editorial calendar and publishing',
      'Consistent brand messaging',
    ],
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: false,
  },
  {
    slug: 'zerone-fit',
    index: '06',
    title: 'Zerone Fit',
    sector: 'Fitness & Wearable Tech',
    categories: ['brand-content'],
    categoryLabels: ['Brand content', 'Social'],
    publicScope: 'Brand content and social',
    summary:
      'Brand storytelling and social content production for a fitness and wearable technology offering.',
    scopeItems: [
      'Brand content direction',
      'Social channel storytelling',
      'Product-led narrative framing',
    ],
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    status: 'published',
    sourceNote: 'Scope as listed on adgrowtech.com (30 Dec 2026); detailed deliverables and outcomes pending owner confirmation.',
    featured: false,
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASES.find((item) => item.slug === slug);
}

export function getCasesByService(serviceSlug: string): CaseStudy[] {
  return CASES.filter((item) => item.relatedServiceSlug === serviceSlug);
}
