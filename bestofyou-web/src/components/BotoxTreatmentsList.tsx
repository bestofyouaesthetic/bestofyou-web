import Link from 'next/link';
import { Lang } from '@/types/translations';

interface Treatment {
  key: string;
  name: string;
  description: string;
}

interface TreatmentsListProps {
  lang: Lang;
  treatments: Treatment[];
  category: string; // Add category prop
}

export default function TreatmentsList({ lang, treatments, category }: TreatmentsListProps) {
  return (
    <div className="space-y-4">
      <p className="text-gray-700 leading-relaxed mb-6">
        Unsere erfahrenen Ärzte beraten Sie individuell zu den für Sie geeigneten
        Behandlungsmöglichkeiten. Jede Behandlung wird auf Ihre persönlichen Bedürfnisse und Wünsche
        abgestimmt.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {treatments.map(treatment => (
          <Link
            key={treatment.key}
            href={`/${lang}/behandlungen/${category}/${treatment.key}`}
            className="group flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-[#c7a97c] hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-2 h-2 bg-[#c7a97c] rounded-full group-hover:bg-[#a8956a] transition-colors duration-200"></div>
              <span className="font-medium text-gray-800 group-hover:text-[#c7a97c] transition-colors duration-200">
                {treatment.name}
              </span>
            </div>
            <svg
              className="w-4 h-4 text-gray-400 group-hover:text-[#c7a97c] transition-colors duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
