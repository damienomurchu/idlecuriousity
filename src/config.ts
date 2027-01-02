// src/config.ts — single entry point for site settings. Every site-specific value lives here; never hardcode them in components.
import defaultOgImage from './assets/og-default.png';

export const site = {
  name: 'Idle Curiosity',
  description:
    'Essays, notes, and small projects from Dublin—following ideas wherever curiosity leads.',
  url: 'https://idlecuriousity.net',
  locale: 'en', // 'en' | 'ko' | 'hu' — UI strings come from src/i18n/<locale>.ts
  author: 'Damien Murphy',
  defaultOgImage, // 1200×630. A post's heroImage takes precedence
} as const;

export const nav = {
  header: [
    { label: 'Writing', href: '/blog' },
    { label: 'Images', href: '/images' },
    { label: 'Projects', href: '/#projects' },
    { label: 'About', href: '/about' },
  ],
} as const;

export const seo = {
  titleTemplate: '%s · Idle Curiosity',
  twitterHandle: '',
  jsonLd: { type: 'Person' as 'Person' | 'Organization', name: site.author },
};

export const blog = {
  postsPerPage: 10,
  dropCap: true, // Drop the first letter of a post two lines, in the accent color
};

export const features = {
  darkMode: true,
};

export const analytics = {
  provider: null as null | 'plausible' | 'ga4' | 'umami',
  id: '',
  // Self-hosted Plausible or Umami: the origin serving the script, no trailing slash.
  // Empty means the hosted service. GA4 ignores it.
  host: '',
};
