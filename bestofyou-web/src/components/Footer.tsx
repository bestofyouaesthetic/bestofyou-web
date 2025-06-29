import Link from 'next/link';

interface FooterProps {
  isRTL: boolean;
  lang: string;
  className?: string;
}

export default function Footer({ isRTL, lang, className = '' }: FooterProps) {
  const currentYear = 2025;

  return (
    <footer className={`bg-white border-t border-gray-200 py-6 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-600">
              {isRTL
                ? `© ${currentYear} BestOfYou Ästhetik. جميع الحقوق محفوظة.`
                : `© ${currentYear} BestOfYou Ästhetik. All rights reserved.`}
            </p>
          </div>
          <div className="flex space-x-6 rtl:space-x-reverse">
            <Link
              href={`/${lang}/privacy`}
              className="text-gray-600 hover:text-rose-600 transition-colors duration-200"
            >
              {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link
              href={`/${lang}/terms`}
              className="text-gray-600 hover:text-rose-600 transition-colors duration-200"
            >
              {isRTL ? 'شروط الاستخدام' : 'Terms of Service'}
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="text-gray-600 hover:text-rose-600 transition-colors duration-200"
            >
              {isRTL ? 'اتصل بنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
