import Link from 'next/link';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 py-4 bg-[#f9f6f0] transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex flex-row justify-between items-center">
          {/* Logo */}
          <div>
            <Link href={`/${lang}`} className="focus:outline-none">
              <img
                src="/logo.webp"
                alt="Best of You Aesthetic Logo"
                width={180}
                height={180}
                className="h-32 w-auto"
                style={{ cursor: 'pointer' }}
              />
            </Link>
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </div>
    </header>
  );
}
