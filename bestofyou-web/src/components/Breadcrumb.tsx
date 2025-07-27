import React from 'react';
import Link from 'next/link';
import { Home, Syringe } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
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
                  {item.name}
                </>
              ) : item.name === 'Behandlungen' ? (
                <>
                  <Syringe className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                  <span className="hidden md:inline">{item.name}</span>
                </>
              ) : (
                item.name
              )}
            </Link>
          ) : (
            <span className="text-[#7A4D32]">{item.name}</span>
          )}
          {index < items.length - 1 && <span className="mx-1 md:mx-2 text-gray-400">&gt;</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
