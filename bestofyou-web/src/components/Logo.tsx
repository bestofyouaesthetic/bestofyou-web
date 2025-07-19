import Link from 'next/link';
import { Lang } from '@/types/translations';

interface LogoProps {
  lang: Lang;
  className?: string;
  align?: 'left' | 'right' | 'center';
}

export default function Logo({ lang, className = '', align = 'left' }: LogoProps) {
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  return (
    <div className={`flex items-center ${alignmentClasses[align]}`}>
      <Link href={`/${lang}`} className="focus:outline-none flex items-center">
        {/* Text */}
        <div className="flex flex-col justify-center">
          <span className="text-sm md:text-base lg:text-lg font-semibold text-gray-800 leading-tight">
            Best of You
          </span>
          <span className="text-xs md:text-sm lg:text-base font-medium text-gray-600 leading-tight">
            Aesthetics
          </span>
        </div>
        {/* Logo SVG */}
        <img
          src="/logo.svg"
          alt="Best of You Aesthetic Logo"
          className={`${className} h-9 md:h-9 lg:h-12`}
          style={{ cursor: 'pointer' }}
        />
      </Link>
    </div>
  );
}
