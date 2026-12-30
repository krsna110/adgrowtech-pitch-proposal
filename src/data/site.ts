export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  brandName: 'AdGrowTech',
  wordmarkLeft: 'ADGROW',
  wordmarkRight: 'TECH',
  tagline: 'Digital growth studio · Bhopal, India',
  pitchBanner:
    'Private redesign proposal for AdGrowTech — illustrative concept, not the live production site.',
  pitchBadge: 'Private Concept Proposal',
  liveSiteUrl: 'https://www.adgrowtech.com/',
  livePrivacyUrl: 'https://www.adgrowtech.com/privacy-policy/',
  liveTermsUrl: 'https://www.adgrowtech.com/terms/',
  contact: {
    email: 'info@adgrowtech.com',
    phone: '+91 7987835378',
    phoneHref: 'tel:+917987835378',
    location: 'Bhopal, India',
  },
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  headerCta: {
    label: 'Discuss a project',
    href: '/contact',
  },
} as const;
