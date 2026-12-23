import {
  getCategoriesWithCounts,
  getProgramBySlug,
  searchAndFilterPrograms,
} from '@/lib/registry';
import type {
  CategoryWithCounts,
  Program,
  ProgramFilterParams,
  ProgramRepository,
  ServiceResult,
} from '@/lib/types';

/**
 * Local-registry implementation of ProgramRepository.
 *
 * When the WDA backend API is introduced in a future phase, implement a
 * `remoteProgramService` matching `ProgramRepository` and swap it at the
 * service boundary without restructuring pages or UI components.
 */
export const localProgramService: ProgramRepository = {
  async listPrograms(params?: ProgramFilterParams): Promise<ServiceResult<Program[]>> {
    return {
      data: searchAndFilterPrograms(params),
      source: 'local-registry',
      timestamp: new Date().toISOString(),
    };
  },

  async getProgramBySlug(slug: string): Promise<ServiceResult<Program | null>> {
    return {
      data: getProgramBySlug(slug) ?? null,
      source: 'local-registry',
      timestamp: new Date().toISOString(),
    };
  },

  async listCategories(): Promise<ServiceResult<CategoryWithCounts[]>> {
    return {
      data: getCategoriesWithCounts(),
      source: 'local-registry',
      timestamp: new Date().toISOString(),
    };
  },
};
