export type BrandAccent = 'green' | 'brown' | 'blue' | 'teal' | 'indigo' | 'violet';

export type ProgramStatus = 'active' | 'coming-soon' | 'planned';

export type IconName =
  | 'clock'
  | 'alarm-clock'
  | 'timer'
  | 'globe'
  | 'watch'
  | 'calendar'
  | 'calendar-days'
  | 'check-square'
  | 'sticky-note'
  | 'list-todo'
  | 'target'
  | 'gamepad-2'
  | 'grid-3x3'
  | 'crown'
  | 'hash'
  | 'bomb'
  | 'brain'
  | 'calculator'
  | 'percent'
  | 'sigma'
  | 'line-chart'
  | 'scale'
  | 'code-2'
  | 'braces'
  | 'binary'
  | 'link'
  | 'file-text'
  | 'type'
  | 'image'
  | 'file-archive'
  | 'file-code'
  | 'download'
  | 'graduation-cap'
  | 'book-open'
  | 'keyboard'
  | 'sparkles'
  | 'arrow-left-right'
  | 'dice-5'
  | 'palette'
  | 'wrench'
  | 'layout-grid';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: IconName;
  accent: BrandAccent;
}

export interface CategoryWithCounts extends Category {
  totalCount: number;
  activeCount: number;
}

export interface Program {
  id: string;
  name: string;
  slug: string;
  description: string;
  categorySlug: string;
  iconName: IconName;
  featured: boolean;
  popular: boolean;
  status: ProgramStatus;
  createdAt: string;
  updatedAt: string;
  keywords: string[];
  tags: string[];
  route: string;
  version?: string;
  localStorageKey?: string;
  instructions?: string[];
  plannedFeatures?: string[];
}

export type ProgramSortOption = 'active-first' | 'name-asc' | 'name-desc' | 'newest';

export interface ProgramFilterParams {
  query?: string;
  categorySlug?: string;
  status?: ProgramStatus | 'all';
  sort?: ProgramSortOption;
}

/**
 * Future Backend Service Interfaces
 * ---------------------------------
 * Defined now so UI components and registries remain decoupled from
 * storage mechanics. No fake APIs or mock auth are implemented here.
 */
export interface ServiceResult<T> {
  data: T;
  source: 'local-registry' | 'remote-api';
  timestamp: string;
}

export interface ProgramRepository {
  listPrograms(params?: ProgramFilterParams): Promise<ServiceResult<Program[]>>;
  getProgramBySlug(slug: string): Promise<ServiceResult<Program | null>>;
  listCategories(): Promise<ServiceResult<CategoryWithCounts[]>>;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  favoriteProgramIds: string[];
  recentProgramIds: string[];
}

export interface FavoritesService {
  getFavorites(): string[];
  toggleFavorite(programId: string): string[];
}
