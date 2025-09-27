import React from 'react';

interface FlexibleTwoColumnLayoutProps {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  leftOrder?: 'first' | 'second';
  rightOrder?: 'first' | 'second';
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  leftBorder?: boolean;
  rightBorder?: boolean;
}

const FlexibleTwoColumnLayout: React.FC<FlexibleTwoColumnLayoutProps> = ({
  leftContent,
  rightContent,
  leftOrder = 'first',
  rightOrder = 'second',
  className = '',
  leftClassName = '',
  rightClassName = '',
  gap = 'lg',
  leftBorder = true,
  rightBorder = true,
}) => {
  const gapClasses = {
    sm: 'gap-4 lg:gap-6',
    md: 'gap-6 lg:gap-8',
    lg: 'gap-8 lg:gap-12',
    xl: 'gap-12 lg:gap-16',
  };

  const orderClasses = {
    first: 'order-1',
    second: 'order-2',
  };

  const leftBorderClasses = leftBorder
    ? 'bg-white border border-gray-200 shadow-sm rounded-lg p-8'
    : '';
  const rightBorderClasses = rightBorder
    ? 'bg-white border border-gray-200 shadow-sm rounded-lg p-8'
    : '';

  return (
    <section className={`py-8 bg-white ${className}`}>
      <div className="container-content">
        <div className={`grid grid-cols-1 lg:grid-cols-2 ${gapClasses[gap]}`}>
          {/* Left Content */}
          <div className={`${orderClasses[leftOrder]} ${leftBorderClasses} ${leftClassName}`}>
            {leftContent}
          </div>

          {/* Right Content */}
          <div className={`${orderClasses[rightOrder]} ${rightBorderClasses} ${rightClassName}`}>
            {rightContent}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlexibleTwoColumnLayout;
