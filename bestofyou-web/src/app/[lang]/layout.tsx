import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SUPPORTED_LANGUAGES, type Lang } from '@/types/translations';

// Generate static params for the lang routes
export async function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map(lang => ({
    lang,
  }));
}

// Define the params type for the layout
type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: Lang }>;
};

// This tells Next.js to statically generate these routes at build time
export const dynamic = 'force-static';

// Generate metadata for the page
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return {
    title: 'Best of You Ästhetik',
    description:
      lang === 'de'
        ? 'Ihre Experten für ästhetische Behandlungen und Schönheitspflege'
        : 'Your experts for aesthetic treatments and beauty care',
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = await Promise.resolve(params);
  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>BestOfYou Ästhetik</title>
      </head>
      <body className="bg-gray-50 flex flex-col min-h-screen">
        <Header lang={lang} />
        <main className="flex-1 pt-16">
          <div className="container mx-auto px-4 py-8">{children}</div>
        </main>
        <Footer isRTL={isRTL} lang={lang} />
      </body>
    </html>
  );
}
