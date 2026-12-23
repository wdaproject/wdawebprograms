import type { Category } from '@/lib/types';

/**
 * Centralized Category Registry.
 * Adding a new category only requires appending an entry here.
 */
export const CATEGORIES: Category[] = [
  {
    id: 'cat-clocks',
    name: 'Clocks & Time',
    slug: 'clocks-and-time',
    description:
      'Digital and analog clocks, world timezones, stopwatches, countdowns, alarms, and focus timers.',
    iconName: 'clock',
    accent: 'blue',
  },
  {
    id: 'cat-calendars',
    name: 'Calendars & Scheduling',
    slug: 'calendars-and-scheduling',
    description:
      'Monthly and yearly calendars, date difference calculators, working days, and age tools.',
    iconName: 'calendar',
    accent: 'green',
  },
  {
    id: 'cat-productivity',
    name: 'Productivity',
    slug: 'productivity',
    description:
      'Local-first to-do lists, notes, daily planners, habit trackers, and personal goal boards.',
    iconName: 'check-square',
    accent: 'teal',
  },
  {
    id: 'cat-games',
    name: 'Games',
    slug: 'games',
    description:
      'Classic browser-based logic and arcade games built for both keyboard and touch screens.',
    iconName: 'gamepad-2',
    accent: 'violet',
  },
  {
    id: 'cat-math',
    name: 'Mathematics & Scientific Tools',
    slug: 'mathematics-and-scientific-tools',
    description:
      'Scientific calculators, graphing tools, statistical helpers, and equation solvers.',
    iconName: 'sigma',
    accent: 'indigo',
  },
  {
    id: 'cat-dev',
    name: 'Text & Developer Tools',
    slug: 'text-and-developer-tools',
    description:
      'JSON formatters, validators, encoders, decoders, word counters, and text utilities.',
    iconName: 'code-2',
    accent: 'brown',
  },
  {
    id: 'cat-files',
    name: 'File & Media Utilities',
    slug: 'file-and-media-utilities',
    description:
      'Client-side image converters, compressors, PDF helpers, and authorized media utilities.',
    iconName: 'image',
    accent: 'blue',
  },
  {
    id: 'cat-education',
    name: 'Education & Learning',
    slug: 'education-and-learning',
    description:
      'Flashcards, quizzes, typing practice, arithmetic drills, and memory training tools.',
    iconName: 'graduation-cap',
    accent: 'green',
  },
  {
    id: 'cat-converters',
    name: 'Converters & Calculators',
    slug: 'converters-and-calculators',
    description:
      'Everyday percentage calculators, unit converters, and practical numeric helpers.',
    iconName: 'arrow-left-right',
    accent: 'teal',
  },
  {
    id: 'cat-random',
    name: 'Random Generators',
    slug: 'random-generators',
    description:
      'Password generators, UUID creators, dice rollers, coin flippers, and random pickers.',
    iconName: 'dice-5',
    accent: 'violet',
  },
  {
    id: 'cat-design',
    name: 'Design & Creativity',
    slug: 'design-and-creativity',
    description:
      'Color palette pickers, contrast checkers, CSS helpers, and simple visual sketchpads.',
    iconName: 'palette',
    accent: 'brown',
  },
  {
    id: 'cat-other',
    name: 'Other Utilities',
    slug: 'other-utilities',
    description:
      'Specialized everyday browser programs and experimental WDA utility prototypes.',
    iconName: 'wrench',
    accent: 'indigo',
  },
];
