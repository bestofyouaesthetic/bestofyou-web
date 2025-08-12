import React from 'react';

interface TwoColumnLayout1Props {
  title: string;
  rightComponent: React.ReactNode;
  className?: string;
  titleClassName?: string;
}

const TwoColumnLayout1: React.FC<TwoColumnLayout1Props> = ({
  title,
  rightComponent,
  className = '',
  titleClassName = '',
}) => {
  return (
    <div className={`w-screen relative left-1/2 right-1/2 -mx-[50vw] py-16 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Two Column Layout - Title left, Component right */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left Column - Title */}
          <div className="w-full md:w-1/2 text-center md:text-left h-full flex flex-col justify-center">
            <h2
              className={`text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4 ${titleClassName}`}
            >
              {title}
            </h2>
          </div>

          {/* Right Column - Component */}
          <div className="w-full md:w-1/2">{rightComponent}</div>
        </div>
      </div>
    </div>
  );
};

export default TwoColumnLayout1;
