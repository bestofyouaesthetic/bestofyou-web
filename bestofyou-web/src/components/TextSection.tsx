import React from 'react';

interface TextSectionProps {
  text: string;
  className?: string;
}

export default function TextSection({ text, className = '' }: TextSectionProps) {
  return (
    <section className={`container-content-y-12 bg-white ${className}`}>
      <div className="max-w-4xl mx-auto">
        <p className="text-lg text-gray-700 leading-relaxed text-left">
          {text}
        </p>
      </div>
    </section>
  );
}
