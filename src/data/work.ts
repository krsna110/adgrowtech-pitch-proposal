export type WorkCategory = 'growth-marketing' | 'digital-products' | 'brand-content';

export interface CaseStudy {
  slug: string;
  approval: 'public-scope-only';
  source: string;
  index: string;
  title: string;
  sector: string;
  categories: WorkCategory[];
  publicScope: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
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
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'homely-decor',
    index: '01',
    title: 'Homely Decor',
    sector: 'Interior & Home',
    categories: ['digital-products'],
    publicScope: 'Website development and e-commerce UX',
    relatedServiceSlug: 'digital-products',
    relatedServiceLabel: 'Digital products',
    featured: true,
  },
  {
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'janta-kumari',
    index: '02',
    title: 'Janta Kumari',
    sector: 'Fashion & Lifestyle',
    categories: ['brand-content', 'growth-marketing'],
    publicScope: 'Social media, content and brand identity',
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    featured: true,
  },
  {
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'frozen-bottle',
    index: '03',
    title: 'Frozen Bottle',
    sector: 'Food & Beverage',
    categories: ['growth-marketing'],
    publicScope: 'Analytics and SEO',
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    featured: true,
  },
  {
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'design-aspirants',
    index: '04',
    title: 'Design Aspirants',
    sector: 'Education',
    categories: ['growth-marketing', 'digital-products'],
    publicScope: 'Search visibility, social media and web presence',
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    featured: false,
  },
  {
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'palm-leylines',
    index: '05',
    title: 'Palm Leylines',
    sector: 'Real Estate / Lifestyle',
    categories: ['brand-content', 'growth-marketing'],
    publicScope: 'Social media and content strategy',
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    featured: false,
  },
  {
    approval: 'public-scope-only',
    source: 'https://www.adgrowtech.com/#work',
    slug: 'zerone-fit',
    index: '06',
    title: 'Zerone Fit',
    sector: 'Fitness & Wearable Tech',
    categories: ['brand-content'],
    publicScope: 'Brand content and social media',
    relatedServiceSlug: 'growth-marketing',
    relatedServiceLabel: 'Growth marketing',
    featured: false,
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASES.find((item) => item.slug === slug);
}

export function getCasesByService(serviceSlug: string): CaseStudy[] {
  return CASES.filter((item) => item.relatedServiceSlug === serviceSlug);
}
