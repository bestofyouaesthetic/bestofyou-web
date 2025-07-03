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
    subtitle: 'Welcome to our aesthetic medicine practice!',
    description:
      'Starting in September, experience natural and responsible aesthetic medicine at the highest level. We are redefining aesthetics – with holistic care, the highest standards, and an atmosphere where you can feel completely at ease. Sign up now and secure an exclusive experience with a special introductory discount.',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    comingSoon: 'Coming Soon!',
    launchDate: 'Launching on September 1, 2025',
    stayTuned: 'Experience the future of aesthetic medicine',
  },
  de: {
    title: 'Demnächst verfügbar',
    subtitle: 'Willkommen in unserer Praxis für ästhetische Medizin!',
    description:
      'Ab September erwartet Sie natürliche und verantwortungsvolle ästhetische Medizin auf höchstem Niveau. Wir definieren Ästhetik neu – mit ganzheitlicher Betreuung, höchsten Standards und einer Atmosphäre, in der Sie sich rundum wohlfühlen können. Melden Sie sich jetzt an und sichern Sie sich ein exklusives Erlebnis mit einem besonderen Einführungsrabatt.',
    days: 'Tage',
    hours: 'Stunden',
    minutes: 'Minuten',
    seconds: 'Sekunden',
    comingSoon: 'Wir starten bald!',
    launchDate: 'Start am 1. September 2025',
    stayTuned: 'Erleben Sie die Zukunft der ästhetischen Medizin',
  },
  ar: {
    title: 'قريباً',
    subtitle: 'مرحباً بكم في عيادتنا للطب التجميلي!',
    description:
      'بدءاً من سبتمبر، استمتع بالطب التجميلي الطبيعي والمسؤول بأعلى المستويات. نحن نعيد تعريف الجمال - مع رعاية شاملة، أعلى المعايير، وبيئة تشعرك بالراحة التامة. سجل الآن واحصل على تجربة حصرية مع خصم خاص للعملاء الجدد.',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثواني',
    comingSoon: 'الافتتاح قريبًا',
    launchDate: 'الافتتاح في 1 سبتمبر 2025',
    stayTuned: 'ترقبوا شيئاً رائعاً!',
  },
};

export default previewTranslations;
