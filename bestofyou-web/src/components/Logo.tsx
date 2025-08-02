import Link from 'next/link';

interface LogoProps {
  className?: string;
  align?: 'left' | 'right' | 'center';
  variant?: 'horizontal' | 'vertical';
}

export default function Logo({
  className = '',
  align = 'left',
  variant = 'horizontal',
}: LogoProps) {
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  const textColorClass = 'text-gray-700';
  const svgFilterClass =
    'filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86';

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center ${alignmentClasses[align]}`}>
        <Link href="/" className="focus:outline-none flex flex-col items-center">
          {/* Logo SVG */}
          <img
            src="/logo.svg"
            alt="Best of You Aesthetic Logo"
            className={`${className} h-14 md:h-16 lg:h-20 mb-2 ${svgFilterClass}`}
            style={{ cursor: 'pointer' }}
          />
          {/* Text below logo */}
          <div className="flex flex-col items-center">
            <span
              className={`text-[14px] md:text-[17px] lg:text-[19px] font-serif font-semibold leading-tight tracking-[0.058em] md:tracking-[0.05em] ${textColorClass}`}
            >
              Best of You
            </span>
            <span
              className={`text-[8px] md:text-[9px] lg:text-[11px] font-medium leading-tight tracking-[0.1em] text-center pl-[1px] ${textColorClass}`}
            >
              AESTHETICS
            </span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex items-center ${alignmentClasses[align]}`}>
      <Link href="/" className="focus:outline-none flex items-center">
        {/* Text */}
        <div className="flex flex-col justify-center mr-1">
          <span
            className={`text-[14px] md:text-[17px] lg:text-[19px] font-serif font-semibold leading-tight tracking-[0.058em] md:tracking-[0.05em] ${textColorClass}`}
          >
            Best of You
          </span>
          <span
            className={`text-[9px] md:text-[10px] lg:text-[12px] font-medium leading-tight tracking-[0.4em] pl-[1px] ${textColorClass}`}
          >
            AESTHETICS
          </span>
        </div>
        {/* Logo SVG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt="Best of You Aesthetic Logo"
          className={`${className} h-14 md:h-16 lg:h-20 ${svgFilterClass}`}
          style={{ cursor: 'pointer' }}
        />
      </Link>
    </div>
  );
}
