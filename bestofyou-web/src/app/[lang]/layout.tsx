import Link from 'next/link';
import Header from '@/components/Header';

type Lang = 'de' | 'ar';


// Generate static params for the lang routes
export async function generateStaticParams() {
  return [
    { lang: 'de' },
    { lang: 'ar' },
  ];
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
  const {lang } = await params;
  return {
    title: 'Best of You Ästhetik',
    description: lang === 'de' 
      ? 'Ihre Experten für ästhetische Behandlungen und Schönheitspflege' 
      : 'Your experts for aesthetic treatments and beauty care',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps) {
  const { lang } = await params;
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
        <Header locale={lang} />
        <main className="flex-grow pt-16 pb-12 md:pt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
        <footer className="bg-gray-800 text-white py-6 border-t border-gray-700">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-300 text-sm mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} BestOfYou Ästhetik. All rights reserved.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm">
                <Link 
                  href={`/${lang}/datenschutzerklaerung`} 
                  className="text-rose-300 hover:text-rose-200 transition-colors duration-200 text-center"
                >
                  {lang === 'ar' ? 'سياسة الخصوصية' : 'Datenschutzerklärung'}
                </Link>
                <Link 
                  href={`/${lang}/impressum`} 
                  className="text-rose-300 hover:text-rose-200 transition-colors duration-200 text-center"
                >
                  {lang === 'ar' ? 'اتصل بنا / الإفصاح القانوني' : 'Kontakt / Impressum'}
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
