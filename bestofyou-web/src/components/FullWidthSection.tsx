import React from 'react';

interface FullWidthSectionProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: '4xl' | '5xl' | '6xl' | '7xl';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  scrollMargin?: string;
}

export default function FullWidthSection({
  children,
  className = 'bg-white',
  maxWidth = '7xl',
  padding = 'lg',
  scrollMargin = 'scroll-mt-32',
}: FullWidthSectionProps) {
  const paddingClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
    xl: 'py-20',
  };

  const maxWidthClasses = {
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
  };

  return (
    <div
      className={`w-screen relative left-1/2 right-1/2 -mx-[50vw] ${className} ${paddingClasses[padding]} ${scrollMargin}`}
    >
      <div className="container-content">
        <div className={`${maxWidthClasses[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8`}>
          {children}
        </div>
      </div>
    </div>
  );
}
