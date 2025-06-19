export type Lang = 'de' | 'ar' | 'en';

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
