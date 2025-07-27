import React from 'react';
import Link from 'next/link';
import { Home, Syringe } from 'lucide-react';
import { Lang } from '@/types/translations';
import { breadcrumbTranslations } from '@/translations/breadcrumb';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  lang: Lang;
}

export default function Breadcrumb({ items, lang }: BreadcrumbProps) {
  const t = breadcrumbTranslations[lang] || breadcrumbTranslations.en;

  // Helper function to translate breadcrumb item names
  const translateName = (name: string): string => {
    // Convert name to lowercase and replace spaces/hyphens for lookup
    const key = name.toLowerCase().replace(/[\s-]/g, '');
    
    // Check if the translation exists in our translations object
    if (key in t) {
      return (t as unknown as Record<string, string>)[key];
    }
    
    // If no translation found, return the original name
    return name;
  };

  return (
    <nav className="text-xs md:text-sm text-gray-600 mb-8 flex items-center flex-wrap">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {item.href ? (
            <Link
              href={item.href}
              className={`hover:text-[#C7B78B] flex items-center ${item.name === 'Behandlungen' ? 'underline' : ''}`}
            >
              {item.name === 'Home' ? (
                <>
                  <Home className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                  {t.home}
                </>
              ) : item.name === 'Behandlungen' ? (
                <>
                  <Syringe className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                  <span className="hidden md:inline">{t.treatments}</span>
                </>
              ) : (
                translateName(item.name)
              )}
            </Link>
          ) : (
            <span className="text-[#7A4D32]">{translateName(item.name)}</span>
          )}
          {index < items.length - 1 && <span className="mx-1 md:mx-2 text-gray-400">&gt;</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
