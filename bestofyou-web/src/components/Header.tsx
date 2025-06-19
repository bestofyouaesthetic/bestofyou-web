"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  locale: string;
}

export default function Header({ locale }: HeaderProps) {
  const router = useRouter();
  const isRTL = locale === 'ar';

  return (
    <header className={`fixed w-full bg-white shadow-md z-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href={`/${locale}`} className="text-xl font-bold text-rose-600">
          BestOfYou Ästhetik
        </Link>
        
        <div className="flex items-center space-x-8 rtl:space-x-reverse">
          <Link 
            href={`/${locale}/services`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {isRTL ? 'خدمات' : 'Services'}
          </Link>
          <Link 
            href={`/${locale}/about`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {isRTL ? 'من نحن' : 'About'}
          </Link>
          <Link 
            href={`/${locale}/contact`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {isRTL ? 'اتصل بنا' : 'Contact'}
          </Link>
          
          {/* Language Switcher */}
          <div className="ml-4">
            <select 
              value={locale}
              onChange={(e) => {
                const newLocale = e.target.value;
                const path = window.location.pathname;
                const newPath = path.replace(/^\/[a-z]{2}\//, `/${newLocale}/`);
                router.push(newPath);
              }}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="de">🇩🇪 DE</option>
              <option value="ar">🇸🇦 عربي</option>
            </select>
          </div>
        </div>
      </nav>
    </header>
  );
}
