import React from 'react';
import CTAButton from './CTAButton';

interface GenericTwoColumnSectionProps {
  image: {
    src: string;
    alt: string;
  };
  imagePosition: 'left' | 'right';
  title: string;
  description: string;
  button: {
    text: string;
    href: string;
  };
  className?: string;
}

const GenericTwoColumnSection: React.FC<GenericTwoColumnSectionProps> = ({
  image,
  imagePosition,
  title,
  description,
  button,
  className = '',
}) => {
  const ImageSection = (
    <div className="w-full lg:w-2/5 relative z-10">
      <div className={`bg-gray-50 rounded-none shadow-lg`}>
        <div className={`relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-none`}>
          <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );

  const ContentSection = (
    <div className="w-full flex flex-col justify-center relative z-0 lg:w-3/5">
      <div
        className={`bg-gray-50 p-8 lg:p-36 rounded-none shadow-lg lg:-mt-8 ${
          imagePosition === 'left' ? 'lg:-ml-8' : 'lg:-mr-8'
        }`}
      >
        <div className="space-y-6 lg:space-y-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-black">
            {title}
          </h2>
          <p className="text-base lg:text-lg text-gray-700 leading-relaxed">{description}</p>
          <div>
            <CTAButton href={button.href}>{button.text}</CTAButton>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className={`py-4 lg:py-16 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-0">
          {/* Mobile: Image always on top, text box full width */}
          {/* Desktop: Respect imagePosition */}
          <div className="lg:hidden w-full px-4 lg:px-6">{ImageSection}</div>
          <div className="lg:hidden w-full">{ContentSection}</div>

          {/* Desktop layout */}
          <div className="hidden lg:flex w-full px-6">
            {imagePosition === 'left' ? (
              <>
                {ImageSection}
                {ContentSection}
              </>
            ) : (
              <>
                {ContentSection}
                {ImageSection}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenericTwoColumnSection;
