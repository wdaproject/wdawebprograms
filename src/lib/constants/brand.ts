import type { BrandAccent, ProgramStatus } from '@/lib/types';

export const BRAND = {
  name: 'WDA Web Programs',
  shortName: 'wdawebprograms',
  parentName: 'World Data Analysis Project',
  acronym: 'WDA',
  tagline: 'Useful Web Programs. Right in Your Browser.',
  subtitle:
    'A growing collection of fast, privacy-respecting, browser-based applications — clocks, calendars, productivity tools, calculators, developer utilities, and classic games.',
  siteUrl: 'https://programs.datastatviz.org',
  releaseNotice:
    'Initial Platform Release: Core architecture, centralized registry, search, categories, and 12 interactive local-first programs are live. Remaining catalog entries are clearly labeled as planned or coming soon.',
} as const;

export const ECOSYSTEM_PLATFORMS = [
  {
    index: '01',
    name: 'DataStatViz',
    role: 'Flagship Platform',
    description:
      'Global data journalism, interactive dashboards, country profiles, and research datasets.',
    url: 'https://datastatviz.org',
    accent: 'green' as BrandAccent,
    current: false,
  },
  {
    index: '02',
    name: 'WDA Charts Database',
    role: 'Visualization Library',
    description:
      'Reusable D3.js charts, statistical graphics, and visual templates.',
    url: 'https://charts.datastatviz.org',
    accent: 'brown' as BrandAccent,
    current: false,
  },
  {
    index: '03',
    name: 'WDA Finance',
    role: 'Financial Intelligence',
    description:
      'Financial tools, education, quantitative analysis, and interactive financial apps.',
    url: 'https://finance.datastatviz.org',
    accent: 'blue' as BrandAccent,
    current: false,
  },
  {
    index: '04',
    name: 'WDA AI Labs',
    role: 'AI Research & R&D',
    description:
      'Artificial intelligence research, LLM systems, machine learning, and AI-powered apps.',
    url: 'https://ai.datastatviz.org',
    accent: 'violet' as BrandAccent,
    current: false,
  },
  {
    index: '05',
    name: 'WDA Web Programs',
    role: 'Interactive Applications',
    description:
      'Clocks, calendars, productivity tools, calculators, developer utilities, and browser games.',
    url: '/',
    accent: 'teal' as BrandAccent,
    current: true,
  },
] as const;

export const ACCENT_TOKENS: Record<
  BrandAccent,
  { color: string; soft: string; text: string; label: string }
> = {
  green: {
    color: 'var(--wda-green)',
    soft: 'var(--wda-green-soft)',
    text: 'var(--wda-green-text)',
    label: 'Vegetation & Utility',
  },
  brown: {
    color: 'var(--wda-brown)',
    soft: 'var(--wda-brown-soft)',
    text: 'var(--wda-brown-text)',
    label: 'Land & Craft',
  },
  blue: {
    color: 'var(--wda-blue)',
    soft: 'var(--wda-blue-soft)',
    text: 'var(--wda-blue-text)',
    label: 'Water & Computation',
  },
  teal: {
    color: 'var(--accent-teal)',
    soft: 'var(--accent-teal-soft)',
    text: 'var(--accent-teal-text)',
    label: 'Interactive Tools',
  },
  indigo: {
    color: 'var(--accent-indigo)',
    soft: 'var(--accent-indigo-soft)',
    text: 'var(--accent-indigo-text)',
    label: 'Math & Logic',
  },
  violet: {
    color: 'var(--accent-violet)',
    soft: 'var(--accent-violet-soft)',
    text: 'var(--accent-violet-text)',
    label: 'Creativity & Learning',
  },
};

export const STATUS_STYLES: Record<
  ProgramStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  active: {
    label: 'Active',
    bg: 'var(--wda-green-soft)',
    text: 'var(--wda-green-text)',
    border: 'var(--wda-green)',
  },
  'coming-soon': {
    label: 'Coming Soon',
    bg: 'var(--wda-blue-soft)',
    text: 'var(--wda-blue-text)',
    border: 'var(--wda-blue)',
  },
  planned: {
    label: 'Planned',
    bg: 'var(--bg-subtle)',
    text: 'var(--ink-secondary)',
    border: 'var(--border-strong)',
  },
};

export const PRIMARY_NAV = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programs' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
] as const;

export const MOBILE_NAV = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'All Programs' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
] as const;
