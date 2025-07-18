import Link from 'next/link';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import Menu from './Menu';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 bg-[#f9f6f0] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-4">
        {/* Desktop Header */}
        <div className="hidden md:block py-3">
          {/* Top row: Logo and Language Switcher */}
          <div className="flex justify-between items-center mb-4">
            {/* Logo */}
            <Link href={`/${lang}`} className="focus:outline-none">
              <img
                src="/logo.webp"
                alt="Best of You Aesthetic Logo"
                width={180}
                height={180}
                className="h-24 w-auto"
                style={{ cursor: 'pointer' }}
              />
            </Link>
            {/* Language Switcher */}
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
          {/* Bottom row: Menu */}
          <div className="flex justify-start">
            <Menu />
          </div>
        </div>
        {/* Mobile Header */}
        <div className="flex md:hidden items-center justify-between relative h-20">
          {/* Menu Button (left) */}
          <div className="flex-1 flex justify-start">
            <Menu />
          </div>
          {/* Logo (center) */}
          <div className="flex-1 flex justify-center h-full items-center">
            <Link href={`/${lang}`} className="focus:outline-none flex items-center h-full">
              <img
                src="/logo.webp"
                alt="Best of You Aesthetic Logo"
                width={140}
                height={140}
                className="max-h-full w-auto object-contain"
                style={{ cursor: 'pointer' }}
              />
            </Link>
          </div>
          {/* Language Switcher (right) */}
          <div className="flex-1 flex justify-end">
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </div>
    </header>
  );
}
