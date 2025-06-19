import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import { Lang } from '@/types/translations';
import { t } from '@/types/translations';
import { headerTranslations } from '@/translations/header';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  const isRTL = lang === 'ar';

  return (
    <header className={`fixed w-full bg-white shadow-md z-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href={`/${lang}`} className="text-xl font-bold text-rose-600">
          BestOfYou Ästhetik
        </Link>
        
        <div className="flex items-center space-x-8 rtl:space-x-reverse">
          <Link 
            href={`/${lang}`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {t('home', lang, headerTranslations)}
          </Link>
          <Link 
            href={`/${lang}/services`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {t('services', lang, headerTranslations)}
          </Link>
          <Link 
            href={`/${lang}/about`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {t('about', lang, headerTranslations)}
          </Link>
          <Link 
            href={`/${lang}/contact`}
            className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
          >
            {t('contact', lang, headerTranslations)}
          </Link>
          
          <LanguageSwitcher currentLang={lang} />
        </div>
      </nav>
    </header>
  );
}
