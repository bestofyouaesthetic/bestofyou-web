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
    <div
      className={`w-full lg:w-[36%] relative z-10 lg:h-[450px] ${imagePosition === 'left' ? 'lg:translate-x-8' : 'lg:-translate-x-16'}`}
    >
      <div className={`bg-gray-50 rounded-none shadow-lg h-full`}>
        <div
          className={`relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-none h-full`}
        >
          <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );

  const ContentSection = (
    <div className="w-full flex flex-col justify-center relative z-0 lg:w-3/5 lg:h-[500px]">
      <div className={`bg-gray-50 p-8 lg:px-16 lg:py-20 rounded-none shadow-lg h-full`}>
        <div
          className={`space-y-6 lg:space-y-8 ${imagePosition === 'left' ? 'lg:pr-16' : 'lg:pr-16'} h-full flex flex-col justify-center`}
        >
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
    <section className={`container-content-y-8 bg-white ${className}`}>
      {/* Mobile: Image always on top, text box full width */}
      <div className="lg:hidden w-full">{ImageSection}</div>
      <div className="lg:hidden w-full">{ContentSection}</div>

      {/* Desktop layout */}
      <div className="hidden lg:flex w-full items-center">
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
    </section>
  );
};

export default GenericTwoColumnSection;
