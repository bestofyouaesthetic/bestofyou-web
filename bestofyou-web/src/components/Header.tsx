import Link from 'next/link';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import Menu from './Menu';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 py-4 bg-[#f9f6f0] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-4">
        <div className="flex flex-row justify-between items-center">
          {/* Logo */}
          <div>
            <Link href={`/${lang}`} className="focus:outline-none">
              <img
                src="/logo.webp"
                alt="Best of You Aesthetic Logo"
                width={128}
                height={128}
                className="cursor-pointer"
              />
            </Link>
          </div>

          {/* Menu and Language Switcher */}
          <div className="flex justify-between items-center">
            <Menu />
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </div>
    </header>
  );
}
