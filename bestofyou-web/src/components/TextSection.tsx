import React from 'react';

interface TextSectionProps {
  text: string;
  className?: string;
  align?: 'left' | 'center';
}

export default function TextSection({ text, className = '', align = 'left' }: TextSectionProps) {
  const textAlignClass = align === 'center' ? 'text-center' : 'text-left';
  const containerAlignClass = align === 'center' ? 'mx-auto' : 'mr-auto';
  
  return (
    <section className={`container-content-y-12 bg-white ${className}`}>
      <div className={`max-w-4xl ${containerAlignClass}`}>
        <p className={`text-lg text-gray-700 leading-relaxed ${textAlignClass}`}>{text}</p>
      </div>
    </section>
  );
}
