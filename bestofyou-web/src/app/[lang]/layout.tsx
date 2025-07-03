import { Metadata } from 'next';
import { getAvailableLanguages } from '@/types/translations';
import { Lang } from '@/types/translations';
import '../globals.css';

export const generateStaticParams = async () => {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
};

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: 'BestOfYou Aesthetic',
    description: 'Coming Soon - BestOfYou Aesthetic',
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
  };
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir}>
      <body className={isRTL ? 'font-sans-ar' : 'font-sans'}>{children}</body>
    </html>
  );
}
