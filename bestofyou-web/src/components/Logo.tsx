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

  const svgFilterClass =
    'filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86';

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center ${alignmentClasses[align]}`}>
        <Link href="/" className="focus:outline-none flex flex-col items-center">
          {/* Logo SVG */}
          <img
            src="/logo_canva.svg"
            alt="Best of You Aesthetic Logo"
            className={`${className} h-14 md:h-16 lg:h-20 ${svgFilterClass}`}
            style={{ cursor: 'pointer' }}
          />
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex items-center ${alignmentClasses[align]}`}>
      <Link href="/" className="focus:outline-none flex items-center">
        {/* Logo SVG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo_canva.svg"
          alt="Best of You Aesthetic Logo"
          className={`${className} h-14 md:h-16 lg:h-20 ${svgFilterClass}`}
          style={{ cursor: 'pointer' }}
        />
      </Link>
    </div>
  );
}
