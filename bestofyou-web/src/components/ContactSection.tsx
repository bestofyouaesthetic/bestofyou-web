import React from 'react';
import SingleColumnLayout from './SingleColumnLayout';
import { ContactSection as ContactSectionData } from '@/types/page-data';
import { Lang } from '@/types/translations';

interface ContactSectionProps {
  data: ContactSectionData;
  lang: Lang;
}

export default function ContactSection({ data, lang }: ContactSectionProps) {
  return (
    <SingleColumnLayout title={data.title} className="bg-white">
      <div className="text-center">
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{data.description}</p>
        <a
          href={`/${lang}${data.ctaHref}`}
          className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors"
        >
          {data.ctaText}
        </a>
      </div>
    </SingleColumnLayout>
  );
}
