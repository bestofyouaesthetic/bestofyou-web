import React from 'react';
import SectionNavigator from './SectionNavigator';
import TreatmentsList from './BotoxTreatmentsList';
import { Lang } from '@/types/translations';

interface InfoSection {
  title: string;
  content?: string;
  botoxTreatments?: Array<{
    key: string;
    name: string;
    description: string;
  }>;
}

interface InfoSectionsWithNavigatorProps {
  sections: InfoSection[];
  lang: Lang;
  category: string; // Add category prop
  className?: string;
}

const InfoSectionsWithNavigator: React.FC<InfoSectionsWithNavigatorProps> = ({
  sections,
  lang,
  category,
  className = '',
}) => {
  return (
    <section className={`bg-gray-50 relative pt-8 ${className}`}>
      <SectionNavigator
        sections={sections.map((section, index) => ({
          id: `section-${index}`,
          title: section.title,
        }))}
      />
      <div className="pt-4 pb-16">
        <div className="lg:container-content">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <div
                key={index}
                id={`section-${index}`}
                className="bg-white rounded-lg p-8 shadow-sm scroll-mt-[220px]"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{section.title}</h3>
                {section.botoxTreatments ? (
                  <TreatmentsList
                    lang={lang}
                    treatments={section.botoxTreatments}
                    category={category}
                  />
                ) : (
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSectionsWithNavigator;
