type Props = {
  params: Promise<{ lang: string }>;
};

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const isRTL = lang === 'ar';
  
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          {isRTL ? 'مرحباً بكم في' : 'Welcome to'}
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-8">
          BestOfYou Ästhetik
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
          {isRTL 
            ? 'نحن نقدم أحدث العلاجات التجميلية والعناية بالبشرة' 
            : 'We provide the latest cosmetic treatments and skincare'}
          
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href={`/${lang}/services`}
            className="px-6 py-3 bg-rose-600 text-white font-medium rounded-lg hover:bg-rose-700 transition-colors duration-200"
          >
            {isRTL ? 'خدماتنا' : 'Our Services'}
          </a>
          <a 
            href={`/${lang}/contact`}
            className="px-6 py-3 border-2 border-rose-600 text-rose-600 font-medium rounded-lg hover:bg-rose-50 dark:hover:bg-gray-800 transition-colors duration-200"
          >
            {isRTL ? 'تواصل معنا' : 'Contact Us'}
          </a>
        </div>
      </div>
    </div>
  );
}
