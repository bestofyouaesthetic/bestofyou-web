interface PreviewTranslations {
  title: string;
  subtitle: string;
  description: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  comingSoon: string;
  launchDate: string;
  stayTuned: string;
}

export const previewTranslations: Record<string, PreviewTranslations> = {
  en: {
    title: 'Coming Soon',
    subtitle: 'Our website is under construction',
    description:
      'We are working hard to bring you an amazing experience. Stay tuned for our launch!',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    comingSoon: 'Coming Soon',
    launchDate: 'Launching on September 1, 2025',
    stayTuned: 'Stay tuned for something amazing!',
  },
  de: {
    title: 'Demnächst verfügbar',
    subtitle: 'Unsere Website befindet sich im Aufbau',
    description:
      'Wir arbeiten hart daran, Ihnen ein tolles Erlebnis zu bieten. Bleiben Sie dran für unseren Start!',
    days: 'Tage',
    hours: 'Stunden',
    minutes: 'Minuten',
    seconds: 'Sekunden',
    comingSoon: 'Demnächst',
    launchDate: 'Start am 1. September 2025',
    stayTuned: 'Bleiben Sie dran für etwas Großartiges!',
  },
  ar: {
    title: 'قريباً',
    subtitle: 'موقعنا قيد الإنشاء',
    description: 'نعمل بجد لتقديم تجربة رائعة لكم. ترقبوا إطلاقنا!',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثواني',
    comingSoon: 'قريباً',
    launchDate: 'سيتم الإطلاق في 1 سبتمبر 2025',
    stayTuned: 'ترقبوا شيئاً رائعاً!',
  },
};

export default previewTranslations;
