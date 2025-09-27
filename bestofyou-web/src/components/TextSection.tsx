import React from 'react';

interface TextSectionProps {
  text: string;
  title?: string;
  className?: string;
  align?: 'left' | 'center';
}

export default function TextSection({
  text,
  title,
  className = '',
  align = 'left',
}: TextSectionProps) {
  const textAlignClass = align === 'center' ? 'text-center' : 'text-left';
  const containerAlignClass = align === 'center' ? 'mx-auto' : 'mr-auto';

  return (
    <div className={`${className}`}>
      <div className={`max-w-4xl ${containerAlignClass}`}>
        {title && (
          <h2 className={`text-2xl font-semibold text-gray-800 mb-6 ${textAlignClass}`}>{title}</h2>
        )}
        <p className={`text-lg text-gray-700 leading-relaxed ${textAlignClass}`}>{text}</p>
      </div>
    </div>
  );
}
