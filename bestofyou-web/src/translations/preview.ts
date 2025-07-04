interface PreviewTranslations {
  title: string;
  subtitle: string;
  description: string;
  location: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  comingSoon: string;
  launchDate: string;
  stayTuned: string;
  // VIP Form
  vipTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  submitButton: string;
  vipBenefit: string;
  submitting: string;
  success: string;
  error: string;
}

export const previewTranslations: Record<string, PreviewTranslations> = {
  en: {
    title: 'Coming Soon',
    subtitle: 'Welcome to our aesthetic medicine clinic!',
    description:
      'Starting in September, experience natural and responsible aesthetic medicine at the highest level. We are redefining aesthetics – with holistic care, the highest standards, and an atmosphere where you can feel completely at ease.',
    location: 'Located in the heart of Bonn Godesberg',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    comingSoon: 'Coming Soon!',
    launchDate: 'Launching on September 1, 2025',
    stayTuned: 'Experience the future of aesthetic medicine in Bonn Godesberg',
    // VIP Form
    vipTitle: 'Join Our VIP List',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'Your email address',
    submitButton: 'Get Early-Bird Discount',
    vipBenefit: 'VIP members receive 15% off their first treatment + exclusive access',
    submitting: 'Processing...',
    success: 'Welcome to our VIP list! Check your email for exclusive benefits.',
    error: 'Registration failed. Please try again.',
  },
  de: {
    title: 'Demnächst',
    subtitle: 'Willkommen in unserer Ästhetik-Praxis!',
    description:
      'Ab September erwartet Sie natürliche und verantwortungsvolle ästhetische Medizin auf höchstem Niveau. Wir definieren Ästhetik neu – mit ganzheitlicher Betreuung, höchsten Standards und einer Atmosphäre, in der Sie sich rundum wohlfühlen.',
    location: 'Mitten im Herzen von Bonn Godesberg',
    days: 'Tage',
    hours: 'Stunden',
    minutes: 'Minuten',
    seconds: 'Sekunden',
    comingSoon: 'Wir starten bald!',
    launchDate: 'Start am 1. September 2025',
    stayTuned: 'Erleben Sie die Zukunft der ästhetischen Medizin in Bonn Godesberg',
    // VIP Form
    vipTitle: 'Werden Sie VIP',
    namePlaceholder: 'Ihr Name',
    emailPlaceholder: 'Ihre E-Mail-Adresse',
    submitButton: 'Frühbucher-Rabatt sichern',
    vipBenefit: 'VIP-Mitglieder erhalten 15% Rabatt auf die erste Behandlung + exklusive Vorteile',
    submitting: 'Wird verarbeitet...',
    success:
      'Willkommen auf unserer VIP-Liste! Bitte überprüfen Sie Ihre E-Mails für exklusive Vorteile.',
    error: 'Registrierung fehlgeschlagen. Bitte versuchen Sie es erneut.',
  },
  ar: {
    title: 'قريباً',
    subtitle: 'مرحباً بكم في عيادتنا للطب التجميلي!',
    description:
      'بدءاً من سبتمبر، استمتع بالطب التجميلي الطبيعي والمسؤول بأعلى المستويات. نحن نعيد تعريف الجمال - مع رعاية شاملة، أعلى المعايير، وبيئة تشعرك بالراحة التامة.',
    location: 'في قلب منطقة بون جودسبرج',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثواني',
    comingSoon: 'الافتتاح قريبًا',
    launchDate: 'بدء التشغيل في 1 سبتمبر 2025',
    stayTuned: 'جرب مستقبل الطب التجميلي في بون جودسبرج',
    // VIP Form
    vipTitle: 'انضم إلى قائمة VIP',
    namePlaceholder: 'اسمك',
    emailPlaceholder: 'عنوان بريدك الإلكتروني',
    submitButton: 'احصل على خصم المبكرين',
    vipBenefit: 'يحصل أعضاء VIP على خصم 15٪ على العلاج الأول + وصول حصري',
    submitting: 'جاري المعالجة...',
    success:
      'مرحبًا بك في قائمة VIP الخاصة بنا! يرجى التحقق من بريدك الإلكتروني للحصول على المزايا الحصرية.',
    error: 'فشل التسجيل. يرجى المحاولة مرة أخرى.',
  },
};

export default previewTranslations;
