interface BreadcrumbTranslations {
  home: string;
  treatments: string;
}

export const breadcrumbTranslations: Record<string, BreadcrumbTranslations> = {
  en: {
    home: 'Home',
    treatments: 'Treatments',
  },
  de: {
    home: 'Startseite',
    treatments: 'Behandlungen',
  },
  ar: {
    home: 'الرئيسية',
    treatments: 'العلاجات',
  },
};

export default breadcrumbTranslations;
