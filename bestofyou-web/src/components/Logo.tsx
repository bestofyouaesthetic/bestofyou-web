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
        <div className="flex flex-col justify-center mr-1">
          <span className="text-[12px] md:text-[13px] lg:text-[15px] font-semibold text-[#7A4D32] leading-tight">
            Best of You
          </span>
          <span className="text-[8px] md:text-[9px] lg:text-[10px] font-medium text-[#7A4D32] leading-tight tracking-[0.2em]">
            AESTHETICS
          </span>
        </div>
        {/* Logo SVG */}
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
