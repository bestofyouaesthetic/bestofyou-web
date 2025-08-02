import { Lang } from '@/types/translations';

export interface Treatment {
  slug: string;
  categorySlug: string;
  translations: {
    [key in Lang]: {
      name: string;
      description: string;
      useCases: string[];
    };
  };
}

export interface Category {
  slug: string;
  translations: {
    [key in Lang]: {
      name: string;
    };
  };
}

export const categories: Category[] = [];

export const treatments: Treatment[] = [];

// Helper functions
export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find(treatment => treatment.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug);
}

export function getTreatmentsByCategory(categorySlug: string): Treatment[] {
  return treatments.filter(treatment => treatment.categorySlug === categorySlug);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getAllTreatments(): Treatment[] {
  return treatments;
}
