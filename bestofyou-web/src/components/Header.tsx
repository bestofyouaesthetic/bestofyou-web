import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import Menu from './Menu';
import Logo from './Logo';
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
            <Logo
              lang={lang}
              className="h-12 md:h-16 lg:h-20"
              align="left"
              containerClassName="flex-1"
            />
            {/* Language Switcher */}
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
          {/* Bottom row: Menu */}
          <div className="flex justify-start">
            <Menu />
          </div>
        </div>
        {/* Mobile Header */}
        <div className="flex md:hidden justify-between relative h-20">
          {/* Menu Button (left) */}
          <div className="flex-1 flex justify-start self-center">
            <Menu />
          </div>
          {/* Logo (center) */}
          <Logo
            lang={lang}
            className="w-24 h-9 sm:w-28 sm:h-10"
            align="center"
            containerClassName="flex-1 mt-4 mb-4"
          />
          {/* Language Switcher (right) */}
          <div className="flex-1 flex justify-end self-center">
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </div>
    </header>
  );
}
