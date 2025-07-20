import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
// import Menu from './Menu';
import Logo from './Logo';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  return (
    <header
      className="w-full fixed top-0 left-0 right-0 z-50 bg-[#683C27] transition-colors duration-300"
      dir="ltr"
    >
      <div className="max-w-full mx-auto px-18 md:px-36">
        {/* Desktop Header */}
        <div className="hidden md:block py-3">
          {/* Top row: Logo and Language Switcher */}
          <div className="flex justify-between items-center my-6">
            {/* Logo */}
            <Logo lang={lang} align="left" />
            {/* Language Switcher */}
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
          {/* Bottom row: Menu */}
          {/* <div className="flex justify-start">
            <Menu />
          </div> */}
        </div>
        {/* Mobile Header */}
        <div className="flex md:hidden justify-between items-center relative h-20">
          {/* Menu Button (left) */}
          {/* <div className="flex-1 flex justify-start self-center">
            <Menu />
          </div> */}
          {/* Logo (center) */}
          <div className="flex-1 flex justify-center items-center">
            <Logo lang={lang} align="center" />
          </div>
          {/* Language Switcher (right) */}
          <div className="flex-1 flex justify-end items-center pr-4">
            <PreviewLanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </div>
    </header>
  );
}
