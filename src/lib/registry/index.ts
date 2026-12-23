import { CATEGORIES } from './categories';
import { PROGRAMS } from './programs';
import { normalizeQuery } from '@/lib/utils/formatters';
import type {
  Category,
  CategoryWithCounts,
  Program,
  ProgramFilterParams,
  ProgramStatus,
} from '@/lib/types';

const STATUS_RANK: Record<ProgramStatus, number> = {
  active: 0,
  'coming-soon': 1,
  planned: 2,
};

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getCategoriesWithCounts(): CategoryWithCounts[] {
  return CATEGORIES.map((category) => {
    const associated = PROGRAMS.filter((p) => p.categorySlug === category.slug);
    return {
      ...category,
      totalCount: associated.length,
      activeCount: associated.filter((p) => p.status === 'active').length,
    };
  });
}

export function getAllPrograms(): Program[] {
  return PROGRAMS;
}

export function getActivePrograms(): Program[] {
  return PROGRAMS.filter((p) => p.status === 'active');
}

export function getFeaturedPrograms(limit = 6): Program[] {
  return PROGRAMS.filter((p) => p.featured && p.status === 'active').slice(0, limit);
}

export function getPopularPrograms(limit = 6): Program[] {
  return PROGRAMS.filter((p) => p.popular && p.status === 'active').slice(0, limit);
}

export function getRecentlyAddedPrograms(limit = 6): Program[] {
  return [...PROGRAMS]
    .sort((a, b) => {
      if (b.createdAt !== a.createdAt) {
        return b.createdAt.localeCompare(a.createdAt);
      }
      return STATUS_RANK[a.status] - STATUS_RANK[b.status];
    })
    .slice(0, limit);
}

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export function getProgramsByCategory(categorySlug: string): Program[] {
  return PROGRAMS.filter((p) => p.categorySlug === categorySlug).sort(
    (a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.name.localeCompare(b.name),
  );
}

export function getRelatedPrograms(program: Program, limit = 3): Program[] {
  const sameCategory = PROGRAMS.filter(
    (p) => p.id !== program.id && p.categorySlug === program.categorySlug,
  ).sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status]);

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const otherActive = PROGRAMS.filter(
    (p) =>
      p.id !== program.id &&
      p.categorySlug !== program.categorySlug &&
      p.status === 'active',
  );

  return [...sameCategory, ...otherActive].slice(0, limit);
}

export function searchAndFilterPrograms({
  query = '',
  categorySlug = 'all',
  status = 'all',
  sort = 'active-first',
}: ProgramFilterParams = {}): Program[] {
  const normalized = normalizeQuery(query);
  const terms = normalized ? normalized.split(' ') : [];

  const filtered = PROGRAMS.filter((program) => {
    if (categorySlug && categorySlug !== 'all' && program.categorySlug !== categorySlug) {
      return false;
    }
    if (status && status !== 'all' && program.status !== status) {
      return false;
    }
    if (terms.length > 0) {
      const category = getCategoryBySlug(program.categorySlug);
      const haystack = normalizeQuery(
        [
          program.name,
          program.description,
          category?.name ?? '',
          ...program.keywords,
          ...program.tags,
        ].join(' '),
      );
      return terms.every((term) => haystack.includes(term));
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'newest':
        return b.createdAt.localeCompare(a.createdAt) || a.name.localeCompare(b.name);
      case 'active-first':
      default:
        return STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.name.localeCompare(b.name);
    }
  });
}

export function getCatalogSummary() {
  return {
    totalPrograms: PROGRAMS.length,
    activePrograms: PROGRAMS.filter((p) => p.status === 'active').length,
    comingSoonPrograms: PROGRAMS.filter((p) => p.status === 'coming-soon').length,
    plannedPrograms: PROGRAMS.filter((p) => p.status === 'planned').length,
    totalCategories: CATEGORIES.length,
  };
}
