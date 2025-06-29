// Centralized language configuration
export const SUPPORTED_LANGUAGES = ['de', 'ar', 'en'] as const;
export type Lang = (typeof SUPPORTED_LANGUAGES)[number];

// Type guard to check if a string is a valid language
export function isLang(lang: string): lang is Lang {
  return SUPPORTED_LANGUAGES.includes(lang as Lang);
}

// Language metadata including native name and flag
export const languages: Record<Lang, { name: string; nativeName: string; flag: string }> = {
  de: {
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
  },
  ar: {
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦',
  },
  en: {
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
  },
};

// Helper to get all available languages
export function getAvailableLanguages(): readonly Lang[] {
  // Return languages in the order we want them displayed
  return ['de', 'ar', 'en'] as const;
}

export interface Translations {
  [key: string]: {
    [key in Lang]?: string;
  };
}

export const t = (key: string, lang: Lang, translations: Translations): string => {
  const translation = translations[key]?.[lang];
  if (!translation) {
    console.warn(`Missing translation for key: ${key} in language: ${lang}`);
    return key;
  }
  return translation;
};
