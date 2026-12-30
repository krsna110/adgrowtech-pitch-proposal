export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  brandName: 'AdGrowTech',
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
} as const;
