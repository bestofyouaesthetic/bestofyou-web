import React from 'react';

interface GenericHeaderProps {
  topText?: string;
  mainTitle?: string;
}

const GenericHeader: React.FC<GenericHeaderProps> = ({
  topText = 'TOP TEXT',
  mainTitle = 'Main Title',
}) => {
  return (
    <section className="container-content-y-8 bg-white text-left">
      {/* Top Text Section */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#C7B78B]"></div>
          <span className="text-[#C7B78B] font-light text-sm tracking-widest uppercase">
            {topText}
          </span>
        </div>
      </div>

      {/* Main Title Section */}
      <div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-light text-gray-800 leading-tight">
          {mainTitle}
        </h1>
      </div>
    </section>
  );
};

export default GenericHeader;
