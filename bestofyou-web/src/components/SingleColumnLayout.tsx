import React from 'react';

interface SingleColumnLayoutProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
}

const SingleColumnLayout: React.FC<SingleColumnLayoutProps> = ({
  title,
  children,
  className = '',
  titleClassName = '',
}) => {
  return (
    <div
      className={`w-screen relative left-1/2 right-1/2 -mx-[50vw] py-16 scroll-mt-32 ${className}`}
    >
      <div className="container-content">
        {/* Single Column Layout - Title on top, Component below */}
        <div className="max-w-4xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-12">
            <h2
              className={`text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4 ${titleClassName}`}
            >
              {title}
            </h2>
          </div>

          {/* Content Section */}
          <div className="w-full">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default SingleColumnLayout;
