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
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-left">
        {/* Top Text Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#C7B78B]"></div>
            <span className="text-[#C7B78B] font-light text-sm tracking-widest uppercase">
              {topText}
            </span>
          </div>
        </div>

        {/* Main Title Section */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800 leading-tight">
            {mainTitle}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default GenericHeader;
