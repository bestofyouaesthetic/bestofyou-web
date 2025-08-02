import Link from 'next/link';
import { Lang } from '@/types/translations';

interface LogoProps {
  lang: Lang;
  className?: string;
  align?: 'left' | 'right' | 'center';
  variant?: 'horizontal' | 'vertical';
}

export default function Logo({
  lang,
  className = '',
  align = 'left',
  variant = 'horizontal',
}: LogoProps) {
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center ${alignmentClasses[align]}`}>
        <Link href={`/${lang}`} className="focus:outline-none flex flex-col items-center">
          {/* Logo SVG */}
          <img
            src="/logo.svg"
            alt="Best of You Aesthetic Logo"
            className={`${className} h-14 md:h-16 lg:h-20 mb-2`}
            style={{ cursor: 'pointer' }}
          />
          {/* Text below logo */}
          <div className="flex flex-col items-center">
            <span className="text-[14px] md:text-[17px] lg:text-[19px] font-serif font-semibold text-gray-800 leading-tight tracking-[0.058em] md:tracking-[0.05em]">
              Best of You
            </span>
            <span className="text-[9px] md:text-[10px] lg:text-[12px] font-medium text-gray-800 leading-tight tracking-[0.4em]">
              AESTHETICS
            </span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex items-center ${alignmentClasses[align]}`}>
      <Link href={`/${lang}`} className="focus:outline-none flex items-center">
        {/* Text */}
        <div className="flex flex-col justify-center mr-1">
          <span className="text-[14px] md:text-[17px] lg:text-[19px] font-serif font-semibold text-gray-800 leading-tight tracking-[0.058em] md:tracking-[0.05em]">
            Best of You
          </span>
          <span className="text-[9px] md:text-[10px] lg:text-[12px] font-medium text-gray-800 leading-tight tracking-[0.4em]">
            AESTHETICS
          </span>
        </div>
        {/* Logo SVG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt="Best of You Aesthetic Logo"
          className={`${className} h-14 md:h-16 lg:h-20`}
          style={{ cursor: 'pointer' }}
        />
      </Link>
    </div>
  );
}
